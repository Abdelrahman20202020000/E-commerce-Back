const { getCategories, getCategory, createCategory, deleteCategory, updateCategory, getProductsByCategory } = require('../controllers/category.controller');
const express = require('express');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const router = express.Router();

router.get('/allcategories',getCategories);
router.get('/onecategory',getCategory);
router.get('/productsbycategory/:id',authenticate,authorize('user'),getProductsByCategory('user'));
router.post('/',authenticate,authorize('admin'),createCategory('admin'));
router.delete('/:id',authenticate,authorize('admin'),deleteCategory('admin'));
router.put('/',updateCategory);
module.exports = router;