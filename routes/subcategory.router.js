const express = require('express');
const { getSubCategories, getOneSubCategory, createSubCategory, deleteSubCategory, getProductsBySubCategory } = require('../controllers/subcategory.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const router = express.Router();

router.get('/allcategories',getSubCategories);
router.get('/onecategory',getOneSubCategory);
router.get('/productsBysubcategory/:id',authenticate,authorize('user'),getProductsBySubCategory('user'));
router.post('/',authenticate,authorize('admin'),createSubCategory('admin'));
router.delete('/:id',authenticate,authorize('admin'),deleteSubCategory('admin'));

module.exports = router;