const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');

const getGoogleClient = () => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    const err = new Error('GOOGLE_CLIENT_ID is not set');
    err.statusCode = 500;
    throw err;
  }
  return { clientId, client: new OAuth2Client(clientId) };
};

// Helper to generate JWT
const generateToken = (id) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not set');
  }
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
};

// @desc    Register user or chef
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, specialty, cuisines, experience, bio, pricing, serviceType, maxCapacity, availability, languages, location } = req.body;

    const normalizedRole = typeof role === 'string' ? role.toLowerCase() : undefined;
    const normalizedExperience = experience === undefined || experience === null || experience === '' ? undefined : Number(experience);

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: normalizedRole,
      specialty,
      cuisines,
      experience: normalizedExperience,
      bio,
      pricing,
      serviceType,
      maxCapacity,
      availability,
      languages,
      location
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email (include password)
    const user = await User.findOne({ email }).select('+password');

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Google Sign-In (returns app JWT)
// @route   POST /api/auth/google
// @access  Public
const googleSignIn = async (req, res) => {
  try {
    const credential = req.body?.credential;
    if (!credential) {
      return res.status(400).json({ message: 'credential is required' });
    }

    const { clientId, client } = getGoogleClient();
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: clientId,
    });

    const payload = ticket.getPayload();
    const email = payload?.email;
    const name = payload?.name || payload?.given_name || 'User';
    const googleId = payload?.sub;

    if (!email || !googleId) {
      return res.status(400).json({ message: 'Invalid Google token payload' });
    }

    let user = await User.findOne({ email });

    if (!user) {
      const generatedPassword = crypto.randomBytes(32).toString('hex');
      user = await User.create({
        name,
        email,
        password: generatedPassword,
        role: 'user',
        googleId,
      });
    } else if (!user.googleId) {
      user.googleId = googleId;
      await user.save();
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  googleSignIn,
};
