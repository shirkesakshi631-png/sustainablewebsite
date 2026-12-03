const Contact = require('../models/contact');

const submitContact = async (req, res) => {
    try {
        console.log('CONTACT DATA AALA:', req.body);
        const { fullName, mobile, email, questionAbout, message } = req.body;

        if (!fullName || !email || !message) {
            return res.status(400).json({ message: 'Please fill all fields' });
        }

        const newContact = new Contact({
            fullName, mobile, email, questionAbout, message
        });

        await newContact.save();
        console.log('SAVED IN CONTACT COLLECTION!');
        res.status(201).json({ message: 'Message Sent Successfully' });
    } catch (err) {
        console.log('CONTACT ERROR:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};

const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.json(contacts);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { submitContact, getContacts };