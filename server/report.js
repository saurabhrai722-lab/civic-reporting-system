const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  title: String,
  description: String,
  location: String,
  category: String,
description: String,
location: String,
latitude: Number,
longitude: Number,
mediaUrl: String,
mediaType: String,
submittedBy: String,
  status: { type: String, default: 'Reported' },
  votes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', reportSchema);
