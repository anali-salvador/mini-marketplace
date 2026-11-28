const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { verifyToken, requireRole } = require('../middlewares/auth');

router.get('/', verifyToken, productController.getAllProducts);
router.get('/:id', verifyToken, productController.getProductById);
router.post('/', verifyToken, requireRole('ADMIN'), productController.createProduct);
router.put('/:id', verifyToken, requireRole('ADMIN'), productController.updateProduct);
router.delete('/:id', verifyToken, requireRole('ADMIN'), productController.deleteProduct);

module.exports = router;
