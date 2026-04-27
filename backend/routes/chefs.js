const express = require('express');
const { protect } = require('../middleware/auth');
const { listChefs, getChefById, toggleAvailability } = require('../controllers/chefsController');

const router = express.Router();

router.get('/', listChefs);
router.get('/:id', getChefById);
router.put('/availability', protect, toggleAvailability);

module.exports = router;
