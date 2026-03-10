const Request = require('../models/Request');

// Citizen creates a new service request / complaint
exports.createRequest = async (req, res) => {
  try {
    const { service, location, description } = req.body;
    const userId = req.user?._id;

    if (!service || !location || !description) {
      return res
        .status(400)
        .json({ message: 'Service, location and description are required' });
    }

    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const imagePath = req.file ? `/uploads/${req.file.filename}` : undefined;

    const request = await Request.create({
      service,
      location,
      description,
      image: imagePath,
      userId,
      status: 'Pending'
    });

    res.status(201).json(request);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Citizen "My Requests" - get all requests for a user
exports.getUserRequests = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: 'userId is required' });
    }

    // Optionally, enforce that user can only see their own requests
    if (req.user.role !== 'admin' && String(req.user._id) !== String(userId)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const requests = await Request.find({ userId })
      .sort({ createdAt: -1 })
      .lean();

    const result = requests.map((r) => ({
      id: r._id,
      service: r.service,
      location: r.location,
      description: r.description,
      image: r.image,
      status: r.status,
      assignedWorker: r.assignedWorker,
      createdAt: r.createdAt
    }));

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

