const mongoose = require('mongoose');

const DEPARTMENTS = [
  'Water Supply',
  'Electricity',
  'Sanitation',
  'Property Tax',
  'Damaged Road',
  'Street Light Issue'
];

const announcementSchema = new mongoose.Schema(
  {
    department: {
      type: String,
      enum: DEPARTMENTS,
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    message: {
      type: String,
      required: true,
      trim: true
    },
    date: {
      type: String
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive'],
      default: 'Active'
    }
  },
  { timestamps: true }
);

const Announcement = mongoose.model('Announcement', announcementSchema);

module.exports = Announcement;

