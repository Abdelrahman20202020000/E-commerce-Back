const express = require('express');
const {upload} = require('../middlewares/upload.middleware')

const { getAllProducts, addProduct, getProductById, updateProduct, deleteProduct, getBestSellers, getNewArrives, changePrice } = require('../controllers/product.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const router = express.Router();

router.get('/',getAllProducts);
router.get('/bestsellers',getBestSellers);
router.get('/newarrives',getNewArrives);
router.get('/:id',getProductById);
router.post('/',authenticate,authorize('admin'),upload.single('img'),addProduct('admin'));
router.put('/:id',authenticate,authorize('admin'),updateProduct('admin'));
router.put('/changeprice/:id',authenticate,authorize('admin'),changePrice('admin'));
router.delete('/:id',authenticate,authorize('admin'),deleteProduct('admin'));

module.exports= router;