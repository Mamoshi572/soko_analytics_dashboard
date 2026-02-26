const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.sqlite');

const Transaction = sequelize.define('Transaction', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    business_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'businesses',
            key: 'id'
        }
    },
    transaction_date: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    amount_kes: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        validate: {
            min: 0
        }
    },
    payment_method: {
        type: DataTypes.ENUM('cash', 'mpesa', 'card', 'bank'),
        defaultValue: 'cash'
    },
    description: DataTypes.TEXT
}, {
    tableName: 'transactions'
});

module.exports = Transaction;