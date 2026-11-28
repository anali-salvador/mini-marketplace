const sequelize = require('../config/database');
const Role = require('./Role');
const User = require('./User');
const Category = require('./Category');
const Product = require('./Product');

// Asociaciones
Role.hasMany(User, { foreignKey: 'RoleId', onDelete: 'RESTRICT' });
User.belongsTo(Role, { foreignKey: 'RoleId', as: 'role', onDelete: 'RESTRICT' });

Category.hasMany(Product, { foreignKey: 'CategoryId', onDelete: 'SET NULL' });
Product.belongsTo(Category, { foreignKey: 'CategoryId', as: 'category', onDelete: 'SET NULL' });

module.exports = {
  sequelize,
  Role,
  User,
  Category,
  Product
};
