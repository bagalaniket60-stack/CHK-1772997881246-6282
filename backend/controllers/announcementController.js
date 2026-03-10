const Announcement = require('../models/Announcement');

// Admin: create new announcement
exports.createAnnouncement = async (req, res) => {
  try {
    const { department, title, message, date, status } = req.body;

    if (!department || !title || !message) {
      return res
        .status(400)
        .json({ message: 'Department, title and message are required' });
    }

    const ann = await Announcement.create({
      department,
      title,
      message,
      date,
      status: status || 'Active'
    });

    res.status(201).json(ann);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Citizen: get active announcements
exports.getActiveAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find({ status: 'Active' })
      .sort({ createdAt: -1 })
      .lean();

    res.json(announcements);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

