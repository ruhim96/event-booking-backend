const express = require('express');
const app = express();
const dotenv = require('dotenv');
const connectDb = require('./config/database');
const userRoutingPath = require('./routes/userRoutes');
const eventRoutingPath = require('./routes/eventRoutes');
const bookingRoutingPath = require('./routes/bookingRoutes');

app.use(express.json());

dotenv.config();

app.get('/', (req,res) => {
    res.send('API is running...');
});

app.use('/user', userRoutingPath);
app.use('/event', eventRoutingPath);
app.use('/booking', bookingRoutingPath);

const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

connectDb();
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});