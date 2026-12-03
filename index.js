const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const contactRoutes = require('./routes/contactroutes');
const feedbackRoutes = require('./routes/feedbackroutes');
const orderRoutes = require('./routes/orderroutes');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb+srv://shravani:shravani123@cluster0.eizmrun.mongodb.net/sustainabledb')
    .then(() => console.log('MongoDB Connected'))
    .catch((err) => console.log('MONGO ERROR:', err));

app.use('/api/users', userRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/orders', orderRoutes);

app.listen(5000, () => {
    console.log('Server Running on Port 5000');
});