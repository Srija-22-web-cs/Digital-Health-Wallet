import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const VitalsChart = ({ data }) => {
  // We expect 'data' to look like: [{ date: '2023-10-01', bpm: 72 }, ...]

  if (!data || data.length === 0) {
    return <div style={{ padding: '20px', background: '#f0f0f0', borderRadius: '8px' }}>No vitals data yet. Upload a report to see trends!</div>;
  }

  return (
    <div style={{ height: '300px', background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
      <h3>❤️ Heart Rate History</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="bpm" stroke="#ef4444" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default VitalsChart;