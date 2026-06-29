const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./models/User');
require('dotenv').config();

const app = express();
const DB_NAME = process.env.DB_NAME || 'Instfy';

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

// Middleware
app.use(express.json()); // JSON data read karne ke liye
app.use(cors()); // Frontend aur Backend ko connect karne ki permission dene ke liye

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/Instfy', {
  dbName: DB_NAME,
})
  .then(() => console.log(" MongoDB Connected Successfully!"))
  .catch((err) => console.error(" Database Connection Error:", err));

// Test Route
app.get('/', (req, res) => {
  res.json({ message: "Backend Server Running..." });
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email aur password required hain." });
    }

    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (trimmedName.length < 2) {
      return res.status(400).json({ message: "Name kam se kam 2 characters ka hona chahiye." });
    }

    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({ message: "Valid email address dalein." });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password kam se kam 6 characters ka hona chahiye." });
    }

    const existingUser = await User.findOne({
      email: new RegExp(`^${escapeRegex(normalizedEmail)}$`, 'i'),
    });

    if (existingUser) {
      return res.status(400).json({ message: "Is email se account already exist karta hai." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: trimmedName,
      email: normalizedEmail,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Account Created Successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Is email se account already exist karta hai." });
    }

    res.status(500).json({ message: "Server error", error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email aur password required hain." });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // 1. Database me check karo ki ye email exist karta hai ya nahi
    const user = await User.findOne({
      email: new RegExp(`^${escapeRegex(normalizedEmail)}$`, 'i'),
    });
    if (!user) {
      return res.status(400).json({ message: "User nahi mila! Pehle register ya Compass me check karein." });
    }

    // 2. Password match karo. New users bcrypt hash use karenge; old Compass plain text users bhi supported hain.
    const isHashedPassword = user.password.startsWith('$2a$') || user.password.startsWith('$2b$') || user.password.startsWith('$2y$');
    const isPasswordValid = isHashedPassword
      ? await bcrypt.compare(password, user.password)
      : user.password === password;

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Galat password! Kripya sahi password dalein." });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET || 'instfy-dev-secret',
      { expiresIn: '7d' }
    );

    // 3. Agar sab sahi hai, toh Token ke sath User ka data (name, email) bhi bhejo
    res.json({
      message: "Login Successful",
      token,
      user: {
        id: user._id,
        name: user.name,   // Yeh aapka manually Compass me dala hua name hai
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

app.use('/api', (req, res) => {
  res.status(404).json({ message: "API route nahi mila." });
});

app.use((error, req, res, next) => {
  res.status(500).json({ message: "Server error", error: error.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
