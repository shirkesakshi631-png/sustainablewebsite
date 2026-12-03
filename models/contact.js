const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    fullName: String,
    mobile: String,
    email: String,
    questionAbout: String,
    message: String,
    createdAt: { type: Date, default: Date.now }
}, { collection: 'contact' });

module.exports = mongoose.model('Contact', contactSchema);