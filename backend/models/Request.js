const mongoose = require('mongoose');

const DEPARTMENTS = [
  'Water Supply',
  'Electricity',
  'Sanitation',
  'Property Tax',
  'Damaged Road',
  'Street Light Issue'
];

const requestSchema = new mongoose.Schema(
  {
    service: {
      type: String,
      enum: DEPARTMENTS,
      required: true
    },
    location: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    image: {
      type: String
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Resolved'],
      default: 'Pending'
    },
    assignedWorker: {
      type: String,
      default: ''
    }
  },
  { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } }
);

const Request = mongoose.model('Request', requestSchema);

module.exports = Request;

