const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const logger = require('../utils/logger');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/occur_db', {
            serverSelectionTimeoutMS: 2000
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return;
    } catch (error) {
        console.error(`Local MongoDB Failed: ${error.message}`);
        console.log('Attempting to start In-Memory MongoDB...');

        try {
            const mongod = await MongoMemoryServer.create();
            const uri = mongod.getUri();
            const conn = await mongoose.connect(uri);
            console.log(`In-Memory MongoDB Connected: ${conn.connection.host}`);
        } catch (memError) {
            console.error(`In-Memory MongoDB Failed: ${memError.message}`);
            // process.exit(1); // Don't kill the process so we can see the logs
        }
    }
};

module.exports = connectDB;
