const express = require('express');
const cors = require('cors');
const { connectDB, sequelize } = require('./config/database');
const { User, Report } = require('./models');

// 👇 1. IMPORT ROUTES
const authRoutes = require('./routes/authRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();
const PORT = process.env.PORT || 8080; 

app.use(cors()); 
app.use(express.json()); 

// 👇 2. USE ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);

app.get('/', (req, res) => {
    res.send('Health Wallet API is Running...');
});

const startServer = async () => {
    await connectDB();
    await sequelize.sync({ force: false }); 
    console.log('📦 Database Tables Synced');

    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
};

startServer();