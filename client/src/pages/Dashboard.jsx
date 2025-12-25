import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import VitalsChart from '../components/VitalsChart';
import { FileText, Upload, Download, Share2, Users } from 'lucide-react'; // Added Share2, Users icons

const Dashboard = () => {
  const [reports, setReports] = useState([]);
  const [sharedReports, setSharedReports] = useState([]); // New State
  const [chartData, setChartData] = useState([]);
  
  const [file, setFile] = useState(null);
  const [reportType, setReportType] = useState('Blood Test');
  const [bpm, setBpm] = useState('');
  
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/'); return; }

    try {
      // 1. Fetch My Uploads
      const myReportsRes = await axios.get('http://localhost:8080/api/reports', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReports(myReportsRes.data);

      // 2. Fetch Reports Shared WITH Me
      const sharedRes = await axios.get('http://localhost:8080/api/reports/shared-with-me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSharedReports(sharedRes.data);
      
      // Update Chart (Combine data if you want, or just keep personal)
      const formattedData = myReportsRes.data
        .filter(r => r.vitals && r.vitals.bpm) 
        .map(r => ({ date: r.reportDate, bpm: r.vitals.bpm }))
        .sort((a, b) => new Date(a.date) - new Date(b.date)); 
      setChartData(formattedData);

    } catch (err) {
      console.error("Error fetching data", err);
    }
  };

  const handleDownload = async (reportId, filename) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`http://localhost:8080/api/reports/${reportId}/download`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob', 
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename.split(/[/\\]/).pop()); 
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert("Could not download file.");
    }
  };

  // 👇 NEW: Handle Sharing
  const handleShare = async (reportId) => {
    const email = prompt("Enter the email of the user (Doctor/Family) to share this report with:");
    if (!email) return;

    try {
        const token = localStorage.getItem('token');
        await axios.post('http://localhost:8080/api/reports/share', 
            { reportId, email }, 
            { headers: { Authorization: `Bearer ${token}` } }
        );
        alert(`Report shared with ${email} successfully!`);
    } catch (err) {
        alert(err.response?.data?.message || "Sharing failed. Check if email exists.");
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file!");
    const formData = new FormData();
    formData.append('reportFile', file);
    formData.append('reportType', reportType);
    formData.append('reportDate', new Date().toISOString().split('T')[0]); 
    formData.append('vitals', JSON.stringify({ bpm: bpm })); 

    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:8080/api/reports', formData, {
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });
      alert('Upload Successful!');
      setFile(null);
      setBpm('');
      fetchData(); 
    } catch (err) {
      alert('Upload Failed');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>🏥 My Health Wallet</h1>
        <button onClick={handleLogout} style={{ background: '#334155', color: 'white', padding: '8px 16px', borderRadius: '4px', border: 'none' }}>Logout</button>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <VitalsChart data={chartData} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px' }}>
        
        {/* Upload Form */}
        <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', height: 'fit-content' }}>
            <h3>📤 Upload New Report</h3>
            <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <label>Report Type</label>
                <select value={reportType} onChange={(e) => setReportType(e.target.value)} style={{ padding: '8px' }}>
                    <option>Blood Test</option>
                    <option>X-Ray</option>
                    <option>MRI</option>
                    <option>Prescription</option>
                </select>
                <label>Heart Rate (BPM) - <i>Optional</i></label>
                <input type="number" placeholder="e.g. 72" value={bpm} onChange={(e) => setBpm(e.target.value)} style={{ padding: '8px' }} />
                <label>File (PDF/Image)</label>
                <input type="file" onChange={(e) => setFile(e.target.files[0])} />
                <button type="submit" style={{ marginTop: '10px', background: '#3b82f6', color: 'white', padding: '10px', borderRadius: '5px', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                    <Upload size={16} /> Upload Report
                </button>
            </form>
        </div>

        {/* Report Lists */}
        <div>
            {/* 1. My Reports */}
            <h3>📄 My Reports</h3>
            {reports.length === 0 ? <p style={{color: '#94a3b8'}}>No reports uploaded yet.</p> : (
                <div style={{ display: 'grid', gap: '15px', marginBottom: '30px' }}>
                    {reports.map((report) => (
                        <div key={report.id} style={{ background: 'white', padding: '15px', borderRadius: '8px', borderLeft: '4px solid #3b82f6', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <strong>{report.reportType}</strong>
                                <span style={{ color: '#64748b', fontSize: '0.9em' }}>{report.reportDate}</span>
                            </div>
                            {report.vitals?.bpm && <div style={{ marginTop: '5px', color: '#ef4444', fontWeight: 'bold' }}>❤️ {report.vitals.bpm} BPM</div>}
                            
                            <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.8em', color: '#94a3b8' }}><FileText size={14} style={{ verticalAlign: 'middle' }} /> {report.filePath.split(/[/\\]/).pop()}</span>
                                <div style={{display: 'flex', gap: '10px'}}>
                                    <button onClick={() => handleShare(report.id)} style={{ background: '#dbeafe', color: '#1e40af', border: 'none', padding: '5px 10px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8em', cursor: 'pointer' }}>
                                        <Share2 size={14} /> Share
                                    </button>
                                    <button onClick={() => handleDownload(report.id, report.filePath)} style={{ background: '#e2e8f0', color: '#334155', border: 'none', padding: '5px 10px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8em', cursor: 'pointer' }}>
                                        <Download size={14} /> Download
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* 2. Shared Reports */}
            <h3><Users size={20} style={{verticalAlign: 'bottom'}}/> Shared With Me</h3>
            {sharedReports.length === 0 ? <p style={{color: '#94a3b8'}}>No reports shared with you.</p> : (
                <div style={{ display: 'grid', gap: '15px' }}>
                    {sharedReports.map((report) => (
                        <div key={report.id} style={{ background: '#f0f9ff', padding: '15px', borderRadius: '8px', borderLeft: '4px solid #8b5cf6', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <strong>{report.reportType}</strong>
                                <span style={{ color: '#64748b', fontSize: '0.9em' }}>By: {report.Owner?.username} ({report.Owner?.email})</span>
                            </div>
                            <div style={{ marginTop: '15px', textAlign: 'right' }}>
                                <button onClick={() => handleDownload(report.id, report.filePath)} style={{ background: 'white', border: '1px solid #e2e8f0', padding: '5px 10px', borderRadius: '4px', display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.8em', cursor: 'pointer' }}>
                                    <Download size={14} /> Download Shared File
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;