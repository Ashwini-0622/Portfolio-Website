const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  bio:  { type: String, required: true },
  email:{ type: String, required: true, trim: true },
  avatar: { type: String, default: '' },
  github: { type: String, default: '' },
  linkedin: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);
