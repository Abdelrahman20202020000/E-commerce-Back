const express = require('express');
const router = express.Router();
const {getSalesReport} = require('../controllers/report.controller');

router.get('/',getSalesReport);

module.exports = router;