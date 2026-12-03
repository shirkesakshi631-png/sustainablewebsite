const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    name: String,
    phone: String,
    address: String,
    city: String,
    pincode: String,
    paymentMethod: String,
    items: [{ name: String, price: Number, qty: Number }],
    totalAmount: Number,
    status: { type: String, default: 'Placed' },
    createdAt: { type: Date, default: Date.now }
}, { collection: 'order' });

module.exports = mongoose.model('Order', orderSchema);