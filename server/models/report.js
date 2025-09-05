const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  category: String,
  description: String,
  location: String,
  mediaUrl: String,
  mediaType: String,
  submittedBy: String,
  latitude: Number,
  longitude: Number,
  status: { type: String, default: 'Pending' },
  votes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', reportSchema);