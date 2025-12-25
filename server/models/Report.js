const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Report = sequelize.define('Report', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    reportType: {
        type: DataTypes.STRING,
        allowNull: false // e.g., "Blood Test", "X-Ray"
    },
    reportDate: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    filePath: {
        type: DataTypes.STRING,
        allowNull: false // Where the file is stored
    },
    // We store vitals as a JSON object string for flexibility
    // Example: '{"bp": "120/80", "heartRate": 72}'
    vitals: {
        type: DataTypes.JSON, 
        allowNull: true
    }
});

module.exports = Report;