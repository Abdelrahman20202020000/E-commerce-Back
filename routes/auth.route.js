const express = require('express');
const { logIn, register } = require('../controllers/auth.controller');
const router = express.Router();

router.post('/',logIn);
// router.post('/register',register);

module.exports = router;