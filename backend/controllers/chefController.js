const User = require('../models/User');
const Booking = require('../models/Booking');

// @desc    Register as a chef (complete onboarding)
// @route   POST /api/chef/register
// @access  Private
const registerChef = async (req, res) => {
  try {
    const { 
      cuisines, 
      experience, 
      bio, 
      servicesOffered, 
      pricing, 
      availability, 
      travelAvailability,
      location,
      address,
      image
    } = req.body;

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.role = 'chef';
    user.cuisines = cuisines;
    user.experience = experience;
    user.bio = bio;
    user.servicesOffered = servicesOffered;
    user.pricing = pricing;
    user.availability = availability;
    user.travelAvailability = travelAvailability;
    user.location = location;
    user.address = address;
    user.image = image;
    user.status = 'pending'; // Requires admin approval

    await user.save();

    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get chef availability
// @route   GET /api/chef/:id/availability
// @access  Public
const getChefAvailability = async (req, res) => {
  try {
    const chef = await User.findOne({ _id: req.params.id, role: 'chef' }).select('availability');
    if (!chef) return res.status(404).json({ message: 'Chef not found' });
    res.json(chef.availability);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Update chef availability
// @route   PUT /api/chef/availability
// @access  Private (Chef only)
const updateChefAvailability = async (req, res) => {
  try {
    if (req.user.role !== 'chef') {
      return res.status(403).json({ message: 'Not authorized as chef' });
    }

    const { weeklySchedule, blockedDates } = req.body;
    const chef = await User.findById(req.user.id);
    
    if (weeklySchedule) chef.availability.weeklySchedule = weeklySchedule;
    if (blockedDates) chef.availability.blockedDates = blockedDates;

    await chef.save();

    // Emit real-time update
    const io = req.app.get('io');
    if (io) {
      io.emit('chef_availability_updated', { chefId: chef._id, availability: chef.availability });
    }

    res.json({ success: true, availability: chef.availability });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Update chef profile
// @route   PUT /api/chef/update-profile
// @access  Private (Chef only)
const updateChefProfile = async (req, res) => {
  try {
    if (req.user.role !== 'chef') {
      return res.status(403).json({ message: 'Not authorized as chef' });
    }

    const updates = req.body;
    const chef = await User.findByIdAndUpdate(req.user.id, updates, { new: true });

    res.json({ success: true, data: chef });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get chef stats for dashboard
// @route   GET /api/chef/stats
// @access  Private (Chef)
const getChefStats = async (req, res) => {
  try {
    const bookings = await Booking.find({ chef: req.user.id });
    
    const stats = {
      totalEarnings: bookings.filter(b => b.status === 'accepted').reduce((acc, b) => acc + b.totalAmount, 0),
      activeBookings: bookings.filter(b => b.status === 'accepted').length,
      completionRate: 100, // Placeholder
      upcomingEvents: bookings.filter(b => b.status === 'accepted' && new Date(b.date) >= new Date()).length
    };
    
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  registerChef,
  getChefAvailability,
  updateChefAvailability,
  updateChefProfile,
  getChefStats,
};
