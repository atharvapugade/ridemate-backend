const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  gender: {
  type: String, 
  enum: ['M', 'F', 'O'],
  default: null,
},
genderVerified: {
  type: Boolean,
  default: false,
},

}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);