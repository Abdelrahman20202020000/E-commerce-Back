const express = require('express');
const { getAllPurchase, createPurchase, getOnePurchase, changePurchseStatus, refundRequest, approveRefund, rejectRefund, getRefundRequests, getRejectedRefund, getMyPurchases, cancelPurchaseByUser, getMyPurchaseHistory, getMyRefundRequest, getPurchaseRequesrt, getApprovedPurchase, changeRefundStatus, refusePurchase, acceptPurchase } = require('../controllers/purchase.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const router = express.Router();

router.get('/',authenticate,authorize('admin'),getAllPurchase('admin'));
router.get('/refundrequest',authenticate,authorize('admin'),getRefundRequests('admin'));
router.get('/purchaserequest',authenticate,authorize('admin'),getPurchaseRequesrt('admin'));
router.get('/approvedpurchase',authenticate,authorize('admin'),getApprovedPurchase('admin'));
router.patch('/approverefund/:id',authenticate,authorize('admin'),approveRefund('admin'));
router.put('/changepurchsestatus/:id/status',authenticate,authorize('admin'),changePurchseStatus('admin'));
router.post('/rejectrefund/:id',authenticate,authorize('admin'),rejectRefund('admin'));
router.post('/acceptpurchase/:id',authenticate,authorize('admin'),acceptPurchase('admin'));
router.post('/refusepurchase/:id',authenticate,authorize('admin'),refusePurchase('admin'));
router.get('/refund',getRefundRequests);
router.get('/one',getOnePurchase);
router.get('/purchaseHistory',authenticate,authorize('user'),getMyPurchaseHistory('user'));
router.get('/myrefunds',authenticate,authorize('user'),getMyRefundRequest('user'));
router.get('/mypurchase',authenticate,authorize('user'),getMyPurchases('user'));
router.get('/rejectedrefund',getRejectedRefund);
router.post('/',authenticate,authorize('user'),createPurchase('user'));
router.post('/refund',authenticate,authorize('user'),refundRequest('user'));
router.delete('/cancelmypurchase/:id',authenticate,authorize('user'),cancelPurchaseByUser('user'));

module.exports = router;