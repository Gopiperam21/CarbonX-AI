const mongoose = require('mongoose');
const { setConnected } = require('../utils/dbStatus');

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/carbonx';
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    setConnected(true);
    console.log('Connected to MongoDB');
  } catch (error) {
    setConnected(false);
    console.error('MongoDB connection failed:', error.message);
    console.warn('Falling back to in-memory sample data. The API is still available with mock data.');
  }
};

module.exports = connectDB;
