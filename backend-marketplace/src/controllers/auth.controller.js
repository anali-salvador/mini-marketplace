const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Role } = require('../models');

const toUserResponse = (user) => ({
  id: user.id,
  nombre: user.nombre,
  email: user.email,
  role: user.role ? user.role.name : null
});

const generateToken = (user) =>
  jwt.sign(toUserResponse(user), process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d'
  });

exports.register = async (req, res) => {
  try {
    const { nombre, email, password } = req.body || {};

    if (!nombre || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Nombre, email y password son requeridos',
        data: null
      });
    }

    if (typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'La contraseña debe tener al menos 6 caracteres',
        data: null
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();

    const existing = await User.findOne({ where: { email: normalizedEmail } });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'El email ya está registrado',
        data: null
      });
    }

    // El rol siempre es CUSTOMER: el cliente no puede elegirlo
    const customerRole = await Role.findOne({ where: { name: 'CUSTOMER' } });
    if (!customerRole) {
      throw new Error('El rol CUSTOMER no existe');
    }

    const user = await User.create({
      nombre,
      email: normalizedEmail,
      password,
      RoleId: customerRole.id
    });
    user.role = customerRole;

    res.status(201).json({
      success: true,
      message: 'Usuario registrado correctamente',
      data: toUserResponse(user)
    });
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        success: false,
        message: error.errors[0].message,
        data: null
      });
    }

    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({
        success: false,
        message: 'El email ya está registrado',
        data: null
      });
    }

    console.error('Error al registrar usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al registrar usuario',
      data: null
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email y password son requeridos',
        data: null
      });
    }

    const user = await User.scope('withPassword').findOne({
      where: { email: String(email).trim().toLowerCase() },
      include: [{ model: Role, as: 'role' }]
    });

    const validPassword = user
      ? await bcrypt.compare(String(password), user.password)
      : false;

    if (!validPassword) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas',
        data: null
      });
    }

    res.json({
      success: true,
      message: 'Inicio de sesión exitoso',
      data: {
        token: generateToken(user),
        user: toUserResponse(user)
      }
    });
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    res.status(500).json({
      success: false,
      message: 'Error al iniciar sesión',
      data: null
    });
  }
};

exports.me = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      include: [{ model: Role, as: 'role' }]
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Usuario no encontrado',
        data: null
      });
    }

    res.json({
      success: true,
      message: 'Usuario obtenido correctamente',
      data: toUserResponse(user)
    });
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener usuario',
      data: null
    });
  }
};
