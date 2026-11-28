const { Product, Category } = require('../models');

const includeCategory = [
  { model: Category, as: 'category', attributes: ['id', 'nombre'] }
];

// Devuelve true si CategoryId no se envió o apunta a una categoría existente
const categoryExists = async (CategoryId) => {
  if (CategoryId === undefined || CategoryId === null || CategoryId === '') {
    return true;
  }
  const id = Number(CategoryId);
  if (!Number.isInteger(id) || id <= 0) return false;
  const category = await Category.findByPk(id);
  return Boolean(category);
};

const normalizeCategoryId = (CategoryId) =>
  CategoryId === '' ? null : CategoryId;

exports.getAllProducts = async (req, res) => {
  try {
    const where = {};
    const { categoryId } = req.query;

    if (categoryId !== undefined) {
      const id = Number(categoryId);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          message: 'categoryId no es válido',
          data: null
        });
      }
      where.CategoryId = id;
    }

    const products = await Product.findAll({
      where,
      include: includeCategory,
      order: [['id', 'ASC']]
    });
    res.json({
      success: true,
      message: 'Productos obtenidos correctamente',
      data: products
    });
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener productos',
      data: null
    });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: includeCategory
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    res.json({
      success: true,
      message: 'Producto obtenido correctamente',
      data: product
    });
  } catch (error) {
    console.error('Error al obtener producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener producto',
      data: null
    });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { nombre, precio, descripcion, ImageUrl, CategoryId } = req.body || {};

    if (!nombre || !precio) {
      return res.status(400).json({
        success: false,
        message: 'Nombre y precio son requeridos',
        data: null
      });
    }

    if (precio <= 0) {
      return res.status(400).json({
        success: false,
        message: 'El precio debe ser mayor a 0',
        data: null
      });
    }

    if (!(await categoryExists(CategoryId))) {
      return res.status(400).json({
        success: false,
        message: 'La categoría no existe',
        data: null
      });
    }

    const created = await Product.create({
      nombre,
      precio,
      descripcion,
      ImageUrl,
      CategoryId: normalizeCategoryId(CategoryId)
    });
    const product = await Product.findByPk(created.id, { include: includeCategory });

    res.status(201).json({
      success: true,
      message: 'Producto creado correctamente',
      data: product
    });
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        success: false,
        message: error.errors[0].message,
        data: null
      });
    }

    console.error('Error al crear producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear producto',
      data: null
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { nombre, precio, descripcion, ImageUrl, CategoryId } = req.body || {};
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    if (precio && precio <= 0) {
      return res.status(400).json({
        success: false,
        message: 'El precio debe ser mayor a 0',
        data: null
      });
    }

    if (!(await categoryExists(CategoryId))) {
      return res.status(400).json({
        success: false,
        message: 'La categoría no existe',
        data: null
      });
    }

    await product.update({
      nombre,
      precio,
      descripcion,
      ImageUrl,
      CategoryId: normalizeCategoryId(CategoryId)
    });
    await product.reload({ include: includeCategory });

    res.json({
      success: true,
      message: 'Producto actualizado correctamente',
      data: product
    });
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        success: false,
        message: error.errors[0].message,
        data: null
      });
    }

    console.error('Error al actualizar producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar producto',
      data: null
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    await product.destroy();

    res.json({
      success: true,
      message: 'Producto eliminado correctamente',
      data: null
    });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar producto',
      data: null
    });
  }
};
