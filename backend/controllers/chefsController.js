const User = require('../models/User');

// @desc    List chefs
// @route   GET /api/chefs
// @access  Public
const listChefs = async (req, res) => {
  try {
    const filter = { role: 'chef', status: 'approved' };
    
    // Optional filters (location, cuisine)
    if (req.query.location) filter.location = new RegExp(req.query.location, 'i');
    if (req.query.cuisine) filter.cuisines = { $in: [new RegExp(req.query.cuisine, 'i')] };

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const totalResults = await User.countDocuments(filter);
    const totalPages = Math.ceil(totalResults / limit);

    const chefs = await User.find(filter)
      .select('-password -__v -role')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const payload = chefs.map((chef) => ({
      id: String(chef._id),
      ...chef
    }));

    res.json({
      success: true,
      data: payload,
      pagination: {
        page,
        limit,
        totalPages,
        totalResults
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get chef by id
// @route   GET /api/chefs/:id
// @access  Public
const getChefById = async (req, res) => {
  try {
    const chef = await User.findOne({ _id: req.params.id, role: 'chef' })
      .select('-password -__v -role')
      .lean();

    if (!chef) {
      return res.status(404).json({ message: 'Chef not found' });
    }

    res.json({
      id: String(chef._id),
      ...chef
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Toggle Global Availability
// @route   PUT /api/chefs/availability
// @access  Private (Chef only)
const toggleAvailability = async (req, res) => {
  try {
    if (req.user.role !== 'chef') {
      return res.status(403).json({ message: 'Only chefs can update availability' });
    }

    const { isAvailable } = req.body;
    
    const chef = await User.findById(req.user.id);
    chef.isAvailable = isAvailable;
    await chef.save();

    // Emit real-time update to all clients
    const io = req.app.get('io');
    if (io) {
      io.emit('chef_availability_changed', { chefId: chef._id, isAvailable });
    }

    res.json({ success: true, isAvailable: chef.isAvailable });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  listChefs,
  getChefById,
  toggleAvailability,
};
