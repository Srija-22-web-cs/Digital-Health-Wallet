const { Sequelize } = require('sequelize');

// Initialize SQLite database using Sequelize ORM
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './health_wallet.db', // This file will be created automatically in the server folder
    logging: false // Set to true if you want to see raw SQL queries in terminal
});

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ SQLite Database Connected Successfully.');
    } catch (error) {
        console.error('❌ Unable to connect to the database:', error);
    }
};

module.exports = { sequelize, connectDB };