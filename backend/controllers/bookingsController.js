const Booking = require('../models/Booking');
const Notification = require('../models/Notification');
const User = require('../models/User');

// @desc    Create a new booking (User books Chef)
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  try {
    const { chefId, date, time, guests, address, specialRequests, totalPrice } = req.body;

    const chef = await User.findById(chefId);
    if (!chef || chef.role !== 'chef') {
      return res.status(404).json({ success: false, message: 'Chef not found' });
    }

    const booking = await Booking.create({
      user: req.user.id,
      chef: chefId,
      date,
      time,
      guests,
      address,
      specialRequests,
      totalPrice
    });

    // Lock the availability slot for the chef
    // Assuming date is a weekday string like "Monday" or we map it to day
    const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
    
    // Find the slot in chef.availability and mark it as booked
    let slotLocked = false;
    if (chef.availability && chef.availability.length > 0) {
      for (const day of chef.availability) {
        if (day.day === dayOfWeek) {
          for (const slot of day.slots) {
            // Very simple time matching (start time matches booking time)
            if (slot.start === time) {
              slot.isBooked = true;
              slotLocked = true;
            }
          }
        }
      }
      if (slotLocked) {
        await chef.save();
        // Broadcast the availability change so other users see it live
        const io = req.app.get('io');
        if (io) {
          io.emit('chef_availability_changed', { chefId: chef._id });
        }
      }
    }

    // Populate user to send name in notification
    await booking.populate('user', 'name');

    // Create notification for chef
    const notification = await Notification.create({
      recipient: chefId,
      sender: req.user.id,
      type: 'booking_request',
      title: 'New Booking Request',
      message: `${req.user.name} has requested a booking for ${date} at ${time}.`,
      relatedBooking: booking._id
    });

    // Emit real-time notification to the chef
    const io = req.app.get('io');
    io.to(chefId.toString()).emit('new_notification', notification);
    io.to(chefId.toString()).emit('new_booking', booking);

    res.status(201).json({ success: true, data: booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Update booking status (Chef approves/rejects)
// @route   PUT /api/bookings/:id/status
// @access  Private
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    // Ensure valid status
    if (!['approved', 'rejected', 'completed', 'cancelled'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const booking = await Booking.findById(req.params.id).populate('chef', 'name');
    
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Only the assigned chef can approve/reject
    if (booking.chef._id.toString() !== req.user.id && req.user.role === 'chef') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this booking' });
    }

    booking.status = status;
    await booking.save();

    // Create notification for the user
    let title = '';
    let message = '';
    let notifType = '';

    if (status === 'approved') {
      title = 'Booking Approved!';
      message = `Chef ${booking.chef.name} has approved your booking for ${booking.date}.`;
      notifType = 'booking_approved';
    } else if (status === 'rejected') {
      title = 'Booking Declined';
      message = `Chef ${booking.chef.name} is unavailable for your requested date.`;
      notifType = 'booking_rejected';
    } else {
      title = `Booking ${status}`;
      message = `Your booking status has been updated to ${status}.`;
      notifType = 'system';
    }

    // If accepted, lock the slot in chef's availability
    if (status === 'accepted') {
      const chef = await User.findById(booking.chef._id);
      const bookingDate = new Date(booking.date);
      const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const dayName = dayNames[bookingDate.getDay()];

      const daySchedule = chef.availability?.weeklySchedule?.find(d => d.day === dayName);
      if (daySchedule) {
        const slot = daySchedule.slots.find(s => s.start === booking.timeSlot.start);
        if (slot) slot.isBooked = true;
      }
      await chef.save();
    }

    // Real-time notification to user
    const io = req.app.get('io');
    if (io) {
      io.to(booking.user._id.toString()).emit('booking_status_changed', {
        bookingId: booking._id,
        status,
        chefName: booking.chef.name
      });
    }

    res.json({ success: true, data: booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get logged in user's bookings (as a user or as a chef)
// @route   GET /api/bookings/me
// @access  Private
const getMyBookings = async (req, res) => {
  try {
    let bookings;
    
    if (req.user.role === 'chef') {
      bookings = await Booking.find({ chef: req.user.id }).populate('user', 'name email').sort('-createdAt');
    } else {
      bookings = await Booking.find({ user: req.user.id }).populate('chef', 'name specialty image').sort('-createdAt');
    }

    res.status(200).json({ success: true, data: bookings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  createBooking,
  updateBookingStatus,
  getMyBookings,
};
