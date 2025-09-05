const express = require('express');
const router = express.Router();
const Report = require('../models/Report');

router.post('/create', async (req, res) => {
  const report = new Report(req.body);
  await report.save();
  res.json(report);
});

router.get('/all', async (req, res) => {
  const reports = await Report.find().sort({ createdAt: -1 });
  res.json(reports);
});

router.put('/vote/:id', async (req, res) => {
  const report = await Report.findByIdAndUpdate(req.params.id, { $inc: { votes: 1 } }, { new: true });
  res.json(report);
});

module.exports = router;
router.put('/status/:id', async (req, res) => {
  const { status } = req.body;
  const report = await Report.findByIdAndUpdate(req.params.id, { status }, { new: true });
  res.json(report);
});