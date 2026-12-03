import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-offers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './managee-offers.html',
  styleUrl: './managee-offers.css'
})
export class ManageeOffers {
  searchText = '';
  selectedFilter = 'All';
  coins = 1250;
  xp = 780;

  newOffer = { title: '', code: '', discount: 10, minOrder: 0, type: 'Percentage' };

  offers = [
    { id: 1, title: 'Welcome Treasure', code: 'ECO10', emoji: '🎁', discount: 10, type: 'Percentage', minOrder: 299, used: 45, limit: 100, expiry: '10 Dec', status: 'Active' },
    { id: 2, title: 'Green Friday Blast', code: 'GREEN50', emoji: '🔥', discount: 50, type: 'Percentage', minOrder: 999, used: 12, limit: 50, expiry: '05 Dec', status: 'Active' },
    { id: 3, title: 'Bottle Lover Deal', code: 'BOTTLE100', emoji: '🍶', discount: 100, type: 'Flat', minOrder: 499, used: 80, limit: 80, expiry: '01 Dec', status: 'Expired' },
    { id: 4, title: 'First Bag Free', code: 'BAG20', emoji: '🛍️', discount: 20, type: 'Percentage', minOrder: 199, used: 5, limit: 200, expiry: '20 Dec', status: 'Active' },
    { id: 5, title: 'Eco Warrior Bonus', code: 'WARRIOR200', emoji: '🏆', discount: 200, type: 'Flat', minOrder: 1499, used: 2, limit: 20, expiry: '31 Dec', status: 'Paused' },
    { id: 6, title: 'Diamond Mega Sale', code: 'DIAMOND60', emoji: '💎', discount: 60, type: 'Percentage', minOrder: 1999, used: 8, limit: 30, expiry: '31 Dec', status: 'Active' },
  ];

  // Decide Card Tier from Offer value
  getTier(o: any) {
    if (o.type === 'Percentage' && o.discount >= 50) return 'diamond';
    if (o.type === 'Flat' && o.discount >= 200) return 'diamond';
    if (o.type === 'Percentage' && o.discount >= 20) return 'gold';
    if (o.type === 'Flat' && o.discount >= 100) return 'gold';
    return 'silver';
  }

  getTierName(o: any) {
    const t = this.getTier(o);
    if (t === 'diamond') return '💎 DIAMOND';
    if (t === 'gold') return '🥇 GOLD';
    return '🥈 SILVER';
  }

  get filteredOffers() {
    return this.offers.filter(o => {
      const match = o.title.toLowerCase().includes(this.searchText.toLowerCase()) || o.code.toLowerCase().includes(this.searchText.toLowerCase());
      if (this.selectedFilter === 'All') return match;
      if (['DIAMOND', 'GOLD', 'SILVER'].includes(this.selectedFilter)) {
        return match && this.getTier(o).toUpperCase() === this.selectedFilter;
      }
      return match && o.status === this.selectedFilter;
    });
  }

  get counts() {
    return {
      total: this.offers.length,
      active: this.offers.filter(o => o.status === 'Active').length,
      diamond: this.offers.filter(o => this.getTier(o) === 'diamond').length,
      gold: this.offers.filter(o => this.getTier(o) === 'gold').length,
      silver: this.offers.filter(o => this.getTier(o) === 'silver').length,
    };
  }

  addOffer() {
    if (!this.newOffer.title || !this.newOffer.code) { alert('Please enter Title & Code!'); return; }
    this.offers.push({
      id: this.offers.length + 1,
      title: this.newOffer.title,
      code: this.newOffer.code.toUpperCase(),
      emoji: '🎉', discount: this.newOffer.discount, type: this.newOffer.type,
      minOrder: this.newOffer.minOrder, used: 0, limit: 100,
      expiry: '31 Dec', status: 'Active'
    });
    this.coins += 50; this.xp += 100;
    alert('New Offer Unlocked! Tier: ' + this.getTierName(this.offers[this.offers.length - 1]));
    this.newOffer = { title: '', code: '', discount: 10, minOrder: 0, type: 'Percentage' };
  }

  toggleOffer(o: any) {
    if (o.status === 'Active') o.status = 'Paused';
    else if (o.status === 'Paused') o.status = 'Active';
  }

  copyCode(code: string) { alert('Code Copied: ' + code); }
  deleteOffer(id: number) { this.offers = this.offers.filter(o => o.id !== id); }
}