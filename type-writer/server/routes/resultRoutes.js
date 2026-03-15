const express = require('express');
const router = express.Router();
const { getResults, addResult, getLeaderboard } = require('../controllers/resultController');
const { protect } = require('../middleware/authMiddleware');

router.get('/leaderboard', getLeaderboard);
router.route('/').get(protect, getResults).post(protect, addResult);

module.exports = router;
