const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  level:    { type: Number, required: true, min: 1, max: 100 },
  category: { type: String, default: 'General' },
}, { timestamps: true });

module.exports = mongoose.model('Skill', skillSchema);
