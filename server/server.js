const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const TableInquiry = require('./models/TableInquiry');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Urban Spoon API is running!' });
});

app.post('/api/inquiries', async (req, res) => {
  try {
    const {
      name,
      phone,
      date,
      timeSlot,
      guests,
      seatingType,
      occasion,
      specialRequest,
    } = req.body;

    if (!name || !phone || !date || !guests) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields (name, phone, date, guests).',
      });
    }

    const inquiry = await TableInquiry.create({
      name,
      phone,
      date,
      timeSlot,
      guests: Number(guests),
      seatingType,
      occasion,
      specialRequest,
    });

    return res.status(201).json({
      success: true,
      message: 'Table inquiry submitted successfully! We will confirm your reservation shortly.',
      data: inquiry,
    });
  } catch (err) {
    console.error('Error saving inquiry:', err);
    return res.status(500).json({
      success: false,
      message: 'Server error while saving your inquiry. Please try again.',
    });
  }
});

app.get('/api/inquiries', async (req, res) => {
  try {
    const inquiries = await TableInquiry.find().sort({ createdAt: -1 });
    return res.json({ success: true, count: inquiries.length, data: inquiries });
  } catch (err) {
    console.error('Error fetching inquiries:', err);
    return res.status(500).json({ success: false, message: 'Failed to fetch inquiries.' });
  }
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });