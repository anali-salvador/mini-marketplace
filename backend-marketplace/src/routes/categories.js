const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category.controller');
const { verifyToken } = require('../middlewares/auth');

router.get('/', verifyToken, categoryController.getAllCategories);

module.exports = router;
