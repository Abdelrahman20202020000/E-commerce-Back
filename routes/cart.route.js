const express = require('express');
const { getCarts, AddToCart, deleteProductFromCart, deleteFullCart, getOneCart, getCartByUserId, approveChanges, refuseChanges, changedPriceProducts } = require('../controllers/cart.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const router = express.Router();

router.get('/',authenticate,authorize('admin'),getCarts('admin'));
router.get('/one',authenticate,authorize('user'),getCartByUserId('user'));
router.get('/changedprice',authenticate,authorize('user'),changedPriceProducts('user'));
// router.get('/cartbyuser',getCartByUserId);
router.post('/',authenticate,authorize('user'),AddToCart('user'));
router.post('/approvechanges',authenticate,authorize('user'),approveChanges('user'));
router.delete('/oneItemFromCart/:productId',authenticate,authorize('user'),deleteProductFromCart('user'));
router.delete('/refusechanges/:id',authenticate,authorize('user'),refuseChanges('user'));
router.delete('/full',authenticate,authorize('user'),deleteFullCart('user'));


module.exports = router;