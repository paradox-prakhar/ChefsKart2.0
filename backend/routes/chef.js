const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  registerChef,
  getChefAvailability,
  updateChefAvailability,
  updateChefProfile,
  getChefStats,
} = require('../controllers/chefController');

router.post('/register', protect, registerChef);
router.get('/:id/availability', getChefAvailability);
router.put('/availability', protect, updateChefAvailability);
router.put('/update-profile', protect, updateChefProfile);
router.get('/stats', protect, getChefStats);

module.exports = router;
