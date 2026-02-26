const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.sqlite');

const Business = sequelize.define('Business', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    business_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    registration_number: {
        type: DataTypes.STRING,
        unique: true
    },
    sector: {
        type: DataTypes.STRING,
        allowNull: false
    },
    county: {
        type: DataTypes.STRING,
        allowNull: false
    },
    location: DataTypes.STRING,
    owner_name: DataTypes.STRING,
    phone_number: DataTypes.STRING,
    email: DataTypes.STRING,
    registration_date: DataTypes.DATE,
    status: {
        type: DataTypes.ENUM('active', 'inactive', 'pending'),
        defaultValue: 'active'
    }
}, {
    tableName: 'businesses'
});

module.exports = Business;