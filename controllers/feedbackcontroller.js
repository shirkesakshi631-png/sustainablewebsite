const Feedback = require('../models/feedback');

const submitFeedback = async (req, res) => {
    try {
        console.log('FEEDBACK DATA AALA:', req.body);
        const { orderRating, tags, mood, message } = req.body;

        if (!message) {
            return res.status(400).json({ message: 'Please write something' });
        }

        const newFeedback = new Feedback({ orderRating, tags, mood, message });
        await newFeedback.save();
        console.log('SAVED IN FEEDBACK COLLECTION!');
        res.status(201).json({ message: 'Feedback Sent Successfully' });
    } catch (err) {
        console.log('FEEDBACK ERROR:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};

const getFeedbacks = async (req, res) => {
    try {
        const feedbacks = await Feedback.find().sort({ createdAt: -1 });
        res.json(feedbacks);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { submitFeedback, getFeedbacks };