const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Role = sequelize.define('Role', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(20),
    allowNull: false,
    validate: {
      isIn: [['ADMIN', 'CUSTOMER']]
    }
  }
}, {
  tableName: 'roles',
  timestamps: true,
  indexes: [
    { unique: true, fields: ['name'], name: 'roles_name_unique' }
  ]
});

module.exports = Role;
