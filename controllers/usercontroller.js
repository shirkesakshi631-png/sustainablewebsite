const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

// ================= REGISTER =================
const registerUser = async (req, res) => {
    try {
        // Frontend kadun kay nav yetay te sagla accept karu - name / fullName / username
        const name = req.body.name || req.body.fullName || req.body.fullname || req.body.username;
        const email = req.body.email;
        const password = req.body.password;

        console.log('DATA AALA:', req.body);
        console.log('NAME MILALA:', name);

        // 1. Validation - Kahi missing asel tar
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Please fill all fields!' });
        }

        // 2. Email adhi pasun ahe ka check kar
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'This Email is already Registered!' });
        }

        // 3. Password Hash kar
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. New User Save kar - City Nahi, Fakt 3 Field
        const newUser = new User({
            name: name,
            email: email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({ message: 'Registration Successful!' });

    } catch (err) {
        console.log('REGISTER ERROR:', err);
        res.status(500).json({ message: 'Server Error: ' + err.message });
    }
};

// ================= LOGIN =================
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        console.log('LOGIN DATA:', req.body);

        if (!email || !password) {
            return res.status(400).json({ message: 'Please fill Email and Password!' });
        }

        // 1. User ahe ka bagh
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'User not found! Please Register first.' });
        }

        // 2. Password match kar
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Incorrect Password!' });
        }

        // 3. Token banav
        const token = jwt.sign({ id: user._id }, 'SECRET_KEY', { expiresIn: '1d' });

        res.json({
            message: 'Login Successful',
            token: token,
            user: {
                name: user.name,
                email: user.email
            }
        });

    } catch (err) {
        console.log('LOGIN ERROR:', err);
        res.status(500).json({ message: 'Server Error: ' + err.message });
    }
};

module.exports = { registerUser, loginUser };