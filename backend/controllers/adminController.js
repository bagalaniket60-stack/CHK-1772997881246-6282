const Request = require('../models/Request');

// Admin: get all requests, optionally filtered by service/department
exports.getAllRequests = async (req, res) => {
  try {
    const { service } = req.query;
    const filter = {};
    if (service) {
      filter.service = service;
    }

    const requests = await Request.find(filter)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Admin: update status and assigned worker for a request
exports.updateRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, assignedWorker } = req.body;

    const update = {};
    if (status) update.status = status;
    if (typeof assignedWorker === 'string') update.assignedWorker = assignedWorker;

    const request = await Request.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true }
    );

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    res.json(request);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

