const express = require('express');
const router = express.Router();
const { getWorkload, rebalanceWorkload } = require('../controllers/workloadController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getWorkload);
router.post('/rebalance', protect, rebalanceWorkload);

module.exports = router;
