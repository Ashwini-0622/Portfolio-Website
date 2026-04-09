const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  description: { type: String, required: true },
  link:        { type: String, default: '' },
  github:      { type: String, default: '' },
  tags:        [{ type: String }],
  image:       { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
