const { Report, User, AccessGrant } = require('../models');
const { Op } = require('sequelize'); // Import Op for case-insensitive search
const multer = require('multer');
const path = require('path');

// --- 1. CONFIGURATION ---

// Configure Storage for Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Save files in 'uploads' folder
    },
    filename: (req, file, cb) => {
        // Rename file to avoid conflicts: unique-timestamp-filename
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

// Init Upload Middleware
const upload = multer({ storage: storage });

exports.uploadMiddleware = upload.single('reportFile');

// --- 2. CORE FUNCTIONS ---

// Upload a new report
exports.uploadReport = async (req, res) => {
    try {
        const { reportType, reportDate, vitals } = req.body;
        
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const newReport = await Report.create({
            userId: req.userId, // Comes from authMiddleware
            reportType,
            reportDate,
            filePath: req.file.path,
            vitals: vitals ? JSON.parse(vitals) : null
        });

        res.status(201).json({ message: 'Report uploaded successfully', report: newReport });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get all reports belonging to the logged-in user
exports.getMyReports = async (req, res) => {
    try {
        const reports = await Report.findAll({ where: { userId: req.userId } });
        res.json(reports);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Download a report file (Secure Stream)
exports.downloadReport = async (req, res) => {
    try {
        const { id } = req.params;
        
        const report = await Report.findByPk(id);

        if (!report) {
            return res.status(404).json({ message: 'Report not found' });
        }

        // SECURITY CHECK:
        // Allow download if: 
        // 1. User is the Owner OR 
        // 2. Report is Shared with this User
        
        const isOwner = report.userId === req.userId;
        const accessGrant = await AccessGrant.findOne({ 
            where: { reportId: id, userId: req.userId } 
        });

        if (!isOwner && !accessGrant) {
            return res.status(403).json({ message: 'Access Denied: You do not own or have permission to view this file.' });
        }

        // Send the file
        res.download(report.filePath); 
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// --- 3. SHARING FUNCTIONS ---

// Share a report with another user by Email
exports.shareReport = async (req, res) => {
    try {
        const { reportId, email } = req.body;
        
        // Clean the input to remove accidental spaces
        const targetEmail = email.trim(); 
        
        console.log(`🔍 Attempting to share Report #${reportId} with: '${targetEmail}'`);

        // 1. Find the report
        const report = await Report.findByPk(reportId);
        if (!report) return res.status(404).json({ message: 'Report not found' });

        // 2. Check ownership (Only owner can share)
        if (report.userId !== req.userId) {
            return res.status(403).json({ message: 'Only the owner can share this report' });
        }

        // 3. Find the user to share with (Case Insensitive Search)
        // Uses Sequelize 'Op.like' to match "Test2" even if you typed "test2"
        const userToShare = await User.findOne({ 
            where: { 
                email: { [Op.like]: targetEmail } 
            } 
        });

        if (!userToShare) {
            console.log(`❌ User '${targetEmail}' not found in DB`);
            return res.status(404).json({ message: `User with email '${targetEmail}' does not exist.` });
        }

        // 4. Create the Access Grant
        // (Optional: Check if already shared to avoid duplicates)
        const existingGrant = await AccessGrant.findOne({
            where: { reportId: report.id, userId: userToShare.id }
        });

        if (!existingGrant) {
            await AccessGrant.create({
                reportId: report.id,
                userId: userToShare.id
            });
        }

        console.log(`✅ Shared successfully with ID ${userToShare.id}`);
        res.json({ message: `Shared successfully with ${userToShare.email}` });

    } catch (error) {
        console.error("Share Error:", error);
        res.status(500).json({ error: error.message });
    }
};

// Get reports that OTHER people have shared with ME
exports.getSharedReports = async (req, res) => {
    try {
        const user = await User.findByPk(req.userId, {
            include: {
                model: Report,
                as: 'SharedReports', // This matches the alias in models/index.js
                include: { 
                    model: User, 
                    as: 'Owner', 
                    attributes: ['username', 'email'] // Include Owner details so we know who sent it
                } 
            }
        });

        if (!user) return res.json([]);

        res.json(user.SharedReports);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};