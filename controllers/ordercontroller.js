const Order = require('../models/order');

const placeOrder = async (req, res) => {
    try {
        console.log('ORDER AALA:', req.body);
        const { name, phone, address, city, pincode, paymentMethod, items, totalAmount } = req.body;

        if (!name || !phone || !address) {
            return res.status(400).json({ message: 'Please fill all details' });
        }

        const newOrder = new Order({ name, phone, address, city, pincode, paymentMethod, items, totalAmount });
        await newOrder.save();
        console.log('ORDER SAVED!');
        res.status(201).json({ message: 'Order Placed Successfully!', orderId: newOrder._id });
    } catch (err) {
        console.log('ORDER ERROR:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};

const getOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { placeOrder, getOrders };