const router = require('express').Router();
const { recommend } = require('../controllers/aiController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/recommend', protect, adminOnly, recommend);

module.exports = router;
