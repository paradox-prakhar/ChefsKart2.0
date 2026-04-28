const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name']
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  password: {
    type: String,
    required: [true, 'Please add a password'],
    minlength: 6,
    select: false // Don't return password by default
  },
  role: {
    type: String,
    enum: ['user', 'chef'],
    default: 'user'
  },
  // Chef specific fields
  cuisines: [{
    type: String
  }],
  experience: {
    type: Number,
    required: function() { return this.role === 'chef'; }
  },
  bio: {
    type: String
  },
  specialty: {
    type: String
  },
  signature_dishes: [{
    type: String
  }],
  awards: [{
    type: String
  }],
  image: {
    type: String
  },
  portfolio: [{
    type: String
  }],
  languages: [{
    type: String
  }],
  servicesOffered: [{
    type: String, // 'daily_cooking', 'one_time', 'catering'
    enum: ['daily_cooking', 'one_time', 'catering']
  }],
  pricing: {
    type: {
      type: String, // 'per_meal', 'per_day'
      enum: ['per_meal', 'per_day']
    },
    amount: Number
  },
  travelAvailability: {
    canTravel: { type: Boolean, default: false },
    rangeKm: { type: Number, default: 0 }
  },
  availability: {
    weeklySchedule: [{
      day: { type: String, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] },
      slots: [{
        start: String, // "09:00"
        end: String,   // "12:00"
        isBooked: { type: Boolean, default: false }
      }]
    }],
    blockedDates: [{ type: Date }]
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['pending', 'approved'],
    default: 'approved'
  },
  googleId: {
    type: String
  },
  // Optional display fields for chef marketplace/profile
  location: {
    type: String
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  reviews: {
    type: Number,
    min: 0,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes for performance
UserSchema.index({ role: 1 });
UserSchema.index({ location: 'text', specialty: 'text', cuisines: 'text' });
UserSchema.index({ email: 1 }, { unique: true });

// Encrypt password using bcrypt
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match user entered password to hashed password in database
UserSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
