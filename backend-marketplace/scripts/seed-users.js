require('dotenv').config();
const { sequelize, Role, User } = require('../src/models');

const users = [
  { nombre: 'Administrador', email: 'admin@productstore.com', password: 'Admin123*', role: 'ADMIN' },
  { nombre: 'Cliente', email: 'cliente@productstore.com', password: 'Cliente123*', role: 'CUSTOMER' }
];

const seedUsers = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    for (const data of users) {
      const [role] = await Role.findOrCreate({ where: { name: data.role } });
      const existing = await User.findOne({ where: { email: data.email } });

      if (existing) {
        console.log(`Ya existe: ${data.email} (${data.role})`);
        continue;
      }

      await User.create({
        nombre: data.nombre,
        email: data.email,
        password: data.password,
        RoleId: role.id
      });
      console.log(`Creado: ${data.email} (${data.role})`);
    }
  } catch (error) {
    console.error('Error al crear usuarios de prueba:', error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
};

seedUsers();
