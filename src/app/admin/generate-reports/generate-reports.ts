import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-generate-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './generate-reports.html',
  styleUrl: './generate-reports.css'
})
export class GenerateReports {
  selectedPeriod = 'This Month';
  selectedType = 'Sales';
  coins = 1250;
  xp = 780;

  
  salesData = [
    { label: 'Mon', sales: 1200, orders: 8 },
    { label: 'Tue', sales: 1800, orders: 12 },
    { label: 'Wed', sales: 900, orders: 6 },
    { label: 'Thu', sales: 2400, orders: 15 },
    { label: 'Fri', sales: 3200, orders: 20 },
    { label: 'Sat', sales: 4100, orders: 25 },
    { label: 'Sun', sales: 2800, orders: 18 },
  ];

  topProducts = [
    { name: 'Steel Hero Bottle', emoji: '🍶', sold: 45, revenue: 22455, growth: '+25%' },
    { name: 'Cloth Bag Warrior', emoji: '🛍️', sold: 38, revenue: 11362, growth: '+18%' },
    { name: 'Bamboo Brush Ninja', emoji: '🪥', sold: 30, revenue: 4470, growth: '-5%' },
    { name: 'Glass Bottle Queen', emoji: '🫙', sold: 22, revenue: 8778, growth: '+12%' },
  ];

  get totals() {
    const totalSales = this.salesData.reduce((s, d) => s + d.sales, 0);
    const totalOrders = this.salesData.reduce((s, d) => s + d.orders, 0);
    return {
      sales: totalSales,
      orders: totalOrders,
      avgOrder: Math.round(totalSales / totalOrders),
      users: 156,
      maxSales: Math.max(...this.salesData.map(d => d.sales))
    };
  }

  downloadReport(format: string) {
    this.coins += 100;
    this.xp += 100;
    alert(`${this.selectedType} Report - ${this.selectedPeriod} - Downloading as ${format}! 📥 +100 XP +100 Coins`);
  }

  printReport() {
    window.print();
  }
}