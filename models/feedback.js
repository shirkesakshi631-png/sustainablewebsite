const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
    orderRating: String,
    tags: [String],
    mood: String,
    message: String,
    createdAt: { type: Date, default: Date.now }
}, { collection: 'feedback' });

module.exports = mongoose.model('Feedback', feedbackSchema);