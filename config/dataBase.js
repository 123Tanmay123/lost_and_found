const mongoose = require('mongoose');

const DB_URL = process.env.DB_URL; // ✅ use env directly

console.log('Connecting to MongoDB with URL:', DB_URL);

const connectDb = async () => {
    try {
        await mongoose.connect(DB_URL);
        console.log('Connected to MongoDB ');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error.message);
        process.exit(1);
    }
}

module.exports = connectDb;