const { Sequelize } = require('sequelize');
const path = require('path');

// SQLite connection - much simpler!
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../database.sqlite'), // File where data is stored
    logging: console.log, // Set to false in production
    define: {
        timestamps: true, // Adds created_at and updated_at automatically
        underscored: true // Uses snake_case instead of camelCase
    }
});

// Test connection
const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ SQLite connection established successfully.');
        console.log('📁 Database file: database.sqlite');
    } catch (error) {
        console.error('❌ Unable to connect to SQLite:', error);
    }
};

testConnection();

module.exports = sequelize;const { Sequelize } = require('sequelize');
const path = require('path');

// SQLite connection - much simpler!
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../database.sqlite'), // File where data is stored
    logging: console.log, // Set to false in production
    define: {
        timestamps: true, // Adds created_at and updated_at automatically
        underscored: true // Uses snake_case instead of camelCase
    }
});

// Test connection
const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ SQLite connection established successfully.');
        console.log('📁 Database file: database.sqlite');
    } catch (error) {
        console.error('❌ Unable to connect to SQLite:', error);
    }
};

testConnection();

module.exports = sequelize;