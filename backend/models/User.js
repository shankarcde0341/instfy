const mongoose = require('mongoose');

const UsersSchema = new mongoose.Schema({
  
 name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true, // Ek email se do account nahi ban sakte
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Users', UsersSchema, 'Users');
