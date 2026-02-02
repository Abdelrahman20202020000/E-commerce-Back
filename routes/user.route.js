const express = require('express');
const { getAllUsers, addUser, updateUser, deleteUser, getUserById, addAddress, activeAddress } = require('../controllers/user.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const router = express.Router();


router.get('/',authenticate,authorize('admin'),getAllUsers('admin'));
router.get('/one',authenticate,authorize('user'),getUserById('user'));
router.post('/',addUser);
// router.post('/createadmin',authenticate,authorize('admin'),addUser('admin'));
router.post('/addaddress',authenticate,authorize('user'),addAddress('user'));
router.post('/activeaddress',authenticate,authorize('user'),activeAddress('user'));
router.put('/',authenticate,authorize('user'),updateUser('user'));
router.delete('/:id',deleteUser);

module.exports = router;