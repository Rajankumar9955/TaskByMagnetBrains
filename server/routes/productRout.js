;


const express = require('express');
const router = express.Router();

const { createProduct, getAllProducts, searchProducts } = require('../controllers/productController');

router.post('/productInsert', createProduct);
router.get('/productshow', getAllProducts);
router.get('/search', searchProducts);

module.exports = router;

