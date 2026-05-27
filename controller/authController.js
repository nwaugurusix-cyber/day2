
const User = require('../models/User');
const JWT = require('jsonwebtoken');

const generateToken = (user) => {
    console.log(process.env.JWT_EXPIRE);
    return JWT.sign(
        { id: user._id, role: user.role }, 
        process.env.JWT_SECRET, 
        {expiresIn: process.env.JWT_EXPIRE}
    );
};

// @route   POST /api/auth/register
exports.registerUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // 1. Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, error: "User already exists" });
    }

    // 2. Create User (password is hashed automatically by our Mongoose hook!)
    const user = await User.create({ email, password });
    const token = generateToken(user);
    
    res.status(201).json({ success: true, token, message: "Registration successful" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @route   POST /api/auth/login
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check if email and password are provided
    if (!email || !password) {
      return res.status(400).json({ success: false, error: "Provide email and password" });
    }

    // 2. Find user in the database
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, error: "Invalid Credentials" });
    }

    // 3. Check if password matches using our custom Schema method
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: "Invalid Credentials" });
    }

    // 4. Success! (Tomorrow we will return a JWT Token here)
    const token = generateToken(user);
    res.status(200).json({ success: true, token, message: "Logged in successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.profile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        res.status(200).json({ success: true, user, message: "Welcome to your profile!" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.adminDashboard = async (req, res) => {
    try {
        res.status(200).json({ success: true, message: "Welcome to the admin dashboard!" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
