const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('database connected...!!');
    } catch (error) {
        console.log(error);
    }
}

module.exports = connectDb;