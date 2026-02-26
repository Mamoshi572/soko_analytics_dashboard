const sequelize = require('../config/database.sqlite');
const Business = require('./Business');
const Transaction = require('./Transaction');

// Define associations
Business.hasMany(Transaction, { foreignKey: 'business_id' });
Transaction.belongsTo(Business, { foreignKey: 'business_id' });

// Sync all models with database
const syncDatabase = async () => {
    try {
        await sequelize.sync({ force: false }); // Set force: true to recreate tables
        console.log('✅ Database synced successfully');
    } catch (error) {
        console.error('❌ Error syncing database:', error);
    }
};

syncDatabase();

module.exports = {
    sequelize,
    Business,
    Transaction
};