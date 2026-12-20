const mongoose = require('mongoose');

const tableInquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    date: {
      type: String,
      required: [true, 'Date is required'],
    },
    timeSlot: {
      type: String,
      required: [true, 'Preferred time is required'],
      default: 'Dinner (7:00 PM - 10:30 PM)',
    },
    guests: {
      type: Number,
      required: [true, 'Number of guests is required'],
      min: [1, 'At least 1 guest is required'],
      max: [30, 'Maximum 30 guests per online inquiry'],
    },
    seatingType: {
      type: String,
      enum: ['AC', 'Non-AC', 'Outdoor'],
      default: 'AC',
    },
    occasion: {
      type: String,
      default: 'Casual Dining',
    },
    specialRequest: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('TableInquiry', tableInquirySchema);