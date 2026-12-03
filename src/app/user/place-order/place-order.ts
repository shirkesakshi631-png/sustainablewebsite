import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-place-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './place-order.html',
  styleUrls: ['./place-order.css']
})
export class PlaceOrder {

  // Step 1 - Delivery Address
  fullName: string = '';
  mobile: string = '';
  address: string = '';
  city: string = '';
  pincode: string = '';

  // Step 2 - Payment
  paymentMethod: string = 'UPI';
  payments = ['UPI', 'Card', 'Cash on Delivery'];

  // Coupon
  couponCode: string = '';
  couponApplied: boolean = false;
  couponMsg: string = '';
  discount: number = 0;

  msg: string = '';

  items = [
    { name: 'Bamboo Toothbrush Set', price: 499, qty: 1 },
    { name: 'Soy Wax Candle', price: 699, qty: 1 }
  ];

  get subtotal() {
    return this.items.reduce((sum, i) => sum + (i.price * i.qty), 0);
  }

  get deliveryCharge() {
    return this.subtotal >= 499 ? 0 : 49;
  }

  get totalPay() {
    return this.subtotal + this.deliveryCharge - this.discount;
  }

  applyCoupon() {
    if (this.couponCode.trim().toUpperCase() === 'ECO10') {
      this.discount = Math.round(this.subtotal * 0.10);
      this.couponApplied = true;
      this.couponMsg = 'Coupon applied! You saved ₹' + this.discount;
    } else {
      this.discount = 0;
      this.couponApplied = false;
      this.couponMsg = 'Invalid coupon code. Try ECO10';
    }
  }

  async placeOrder() {
    if (!this.fullName || !this.mobile || !this.address || !this.city || !this.pincode) {
      alert('Please fill all delivery address fields!');
      return;
    }
    if (this.mobile.length < 10) {
      alert('Please enter valid 10-digit mobile number!');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: this.fullName,
          phone: this.mobile,
          address: this.address,
          city: this.city,
          pincode: this.pincode,
          paymentMethod: this.paymentMethod,
          items: this.items,
          totalAmount: this.totalPay
        })
      });
      const data: any = await res.json();
      this.msg = data.message;
      alert('Order Placed Successfully! Order ID: ' + data.orderId);
    } catch (err) {
      alert('Backend is not running! Start node index.js');
    }
  }
}