const express = require('express');
const { getOneReview, getAllReviews, createReview, updateReview, approveReview, getApprovedReviews, hideReview } = require('../controllers/review.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const router = express.Router();

router.get('/onereview',getOneReview);
router.get('/allreviews',authenticate,authorize('admin'),getAllReviews('admin'));
router.get('/approved',getApprovedReviews);
router.post('/',authenticate,authorize('user'),createReview('user'));
router.patch('/:id',authenticate,authorize('admin'),approveReview('admin'));    
router.put('/',updateReview);
router.delete('/:id',hideReview);

module.exports = router;