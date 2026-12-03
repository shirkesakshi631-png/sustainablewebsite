import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-faq',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './frequently-questions.html',
  styleUrl: './frequently-questions.css'
})
export class Faq {
  searchText = '';
  selectedCategory = 'All';

  categories = ['All', 'Order', 'Delivery', 'Payment', 'Return', 'Products', 'Account'];

  faqs = [
    { q: 'How to place an order?', a: 'Select a product > Add to Cart > Enter address > Pay. You will get an SMS after order confirmation.', cat: 'Order', icon: '🛒', open: true },
    { q: 'How many days does delivery take?', a: 'Same day in Satara, 1-2 days in Pune / Mumbai, 2-3 days in other cities.', cat: 'Delivery', icon: '🚚', open: false },
    { q: 'What is the delivery charge?', a: 'FREE delivery on orders above Rs.499. Only Rs.40 delivery charge for orders below Rs.499.', cat: 'Delivery', icon: '🎁', open: false },
    { q: 'Is Cash On Delivery available?', a: 'Yes, COD is available. UPI, Card and Net Banking are also accepted. No extra charge for COD.', cat: 'Payment', icon: '💳', open: false },
    { q: 'What to do if payment fails?', a: 'Don\'t worry, money is auto-refunded in 3-5 days. Check status in Order History.', cat: 'Payment', icon: '⚠️', open: false },
    { q: 'Can I return if I don\'t like the product?', a: 'Yes, easy return in 7 days. Go to My Orders > Return. Pickup will be done in 24 hours.', cat: 'Return', icon: '↩️', open: false },
    { q: 'In how many days will I get a refund?', a: 'After product pickup, refund comes to your account in 2-3 days.', cat: 'Return', icon: '💰', open: false },
    { q: 'Are products 100% eco-friendly?', a: 'Yes, all products are plastic-free, biodegradable and chemical-free. Every product has a certificate.', cat: 'Products', icon: '🌿', open: false },
    { q: 'Is there a discount on bulk orders?', a: 'Yes, 20% discount + FREE delivery on 10+ products. Select Bulk Order from Contact Us page.', cat: 'Products', icon: '📦', open: false },
    { q: 'What to do if I forget my password?', a: 'Click Forgot Password on Login page. You will get a link on email, set a new password there.', cat: 'Account', icon: '🔒', open: false },
    { q: 'How to delete my account?', a: 'Go to Profile > Settings > Delete Account. For any issue, mail us at support@ecobasket.in', cat: 'Account', icon: '👤', open: false },
  ];

  get filteredFaqs() {
    return this.faqs.filter(f =>
      (this.selectedCategory === 'All' || f.cat === this.selectedCategory) &&
      (f.q.toLowerCase().includes(this.searchText.toLowerCase()) || f.a.toLowerCase().includes(this.searchText.toLowerCase()))
    );
  }

  toggleFaq(faq: any) { faq.open = !faq.open; }
  setCategory(c: string) { this.selectedCategory = c; }
}