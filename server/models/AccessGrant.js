const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const AccessGrant = sequelize.define('AccessGrant', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // We don't need much here, just the links which we define in index.js
    permissionLevel: {
        type: DataTypes.STRING,
        defaultValue: 'VIEW' // scalable for later
    }
});

module.exports = AccessGrant;