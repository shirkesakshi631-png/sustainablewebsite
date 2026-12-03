import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule, RouterModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {
  selectedIndex = 0;
  qty = 1;
  fallback = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800';
  onImgError(e: any) { e.target.src = this.fallback; }
  selectProduct(i: number) { this.selectedIndex = i; this.qty = 1; window.scrollTo({ top: 0, behavior: 'smooth' }); }
  inc() { this.qty++; } dec() { if (this.qty > 1) this.qty--; }
  get p() { return this.products[this.selectedIndex]; }

  products = [
    {
      name: 'Bamboo Toothbrush - Pack of 4', category: 'Personal Care', price: 'Rs.199', old: 'Rs.299', rating: '4.9', reviews: '2,340', image: 'assets/https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=800',
      madeFrom: '100% Natural Bamboo + Charcoal Bristles',
      materials: ['Bamboo Wood', 'Charcoal Bristles', 'No Plastic Handle', 'Beeswax Coating'],
      howMade: 'Bamboo is cut into small sticks, polished with coconut oil, dried in sunlight for 2 days, then soft charcoal bristles are fixed. No chemical coating is used.',
      whyUseful: 'Plastic brush takes 500 years to decompose. This brush mixes in soil in 6 months. Bamboo is naturally anti-bacterial, so germs do not grow. Safe for teeth and gums.',
      ecoImpact: '1 Brush Saves 4 Plastic Brushes | 100% Biodegradable | Zero Plastic Waste',
      benefits: ['Gum Friendly', 'Anti-Bacterial', 'Lasts 3 Months', 'Kids Safe'],
      usage: 'Use 2 times a day. Change after 3 months. Old brush can be buried in garden soil - it becomes compost.'
    },
    {
      name: 'Handmade Natural Soap', category: 'Personal Care', price: 'Rs.249', old: 'Rs.399', rating: '5.0', reviews: '1,890', image: 'assets/soap.jpg',
      madeFrom: 'Coconut Oil + Shea Butter + Turmeric + Aloe Vera',
      materials: ['Cold Pressed Coconut Oil', 'Shea Butter', 'Turmeric', 'Aloe Vera', 'No SLS', 'No Paraben'],
      howMade: 'Step 1: Coconut oil and Shea butter are melted on low heat. Step 2: Turmeric and Aloe Vera are mixed. Step 3: Mixture is poured in wooden mould and kept for 48 hours. Step 4: Cut into bars and dried in shade for 7 days. No chemicals are added.',
      whyUseful: 'Chemical soap makes skin dry and itchy. This soap keeps skin soft, gives natural glow, removes tan. Safe for kids, sensitive skin and face also.',
      ecoImpact: 'No Plastic Packaging - Packed in Paper | No Chemical Water Pollution | Soap Water Is Safe For Plants',
      benefits: ['Glowing Skin', 'No Dryness', 'Removes Tan', 'For All Skin Types'],
      usage: 'Use daily for bath and face. Keep soap in dry soap dish after use, so it lasts 1 month longer.'
    },
    {
      name: 'Organic Face Serum', category: 'Personal Care', price: 'Rs.299', old: 'Rs.399', rating: '4.8', reviews: '980', image: 'assets/serum.jpg',
      madeFrom: 'Rosehip Oil + Vitamin C + Vitamin E + Aloe Vera Gel',
      materials: ['Rosehip Oil', 'Vitamin C', 'Vitamin E', 'Aloe Vera', 'Glass Bottle'],
      howMade: 'Step 1: Rosehip seeds are cold pressed to get oil. Step 2: Vitamin C and E are mixed slowly. Step 3: Aloe Vera gel is added for cooling. Step 4: Filled in glass bottle without any preservative.',
      whyUseful: 'Chemical creams damage skin in long term. This serum removes dark spots, pimples marks, gives natural glow in 3 weeks. Very light, no sticky feeling.',
      ecoImpact: 'Glass Bottle Is Reusable | No Micro-Plastic | No Animal Testing',
      benefits: ['Glowing Skin', 'Reduces Spots', 'Removes Pimple Marks', 'Light Weight'],
      usage: 'At night before sleeping, take 2-3 drops and massage on clean face. Use daily for best result.'
    },
    {
      name: 'Wild Forest Honey - 500g', category: 'Organic Food', price: 'Rs.299', old: 'Rs.399', rating: '4.9', reviews: '3,100', image: 'assets/honey.jpg',
      madeFrom: '100% Raw Honey - Direct From Forest Bees',
      materials: ['Raw Honey', 'No Sugar Added', 'No Preservative', 'Glass Jar'],
      howMade: 'Step 1: Honey is collected from forest bee hives by local beekeepers. Step 2: It is filtered with cotton cloth only - not heated. Step 3: Packed directly in glass jar. No sugar, no colour, no chemical is added.',
      whyUseful: 'Market honey has added sugar. This raw honey boosts immunity, helps in cough, cold, weight loss and gives instant energy. Good for kids and old people also.',
      ecoImpact: 'Supports 50+ Local Beekeepers | Bee Friendly Farming | Bees Help In Pollination - More Fruits And Vegetables Grow',
      benefits: ['Boost Immunity', 'Natural Energy', 'Good For Cough', 'Helps In Weight Loss'],
      usage: 'Morning: 1 spoon honey in warm water with lemon. Night: 1 spoon honey with warm milk for good sleep.'
    },
    {
      name: 'Steel Water Bottle - 1L', category: 'Daily Needs', price: 'Rs.499', old: 'Rs.799', rating: '4.9', reviews: '4,500', image: 'assets/https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800',
      madeFrom: 'Food Grade 304 Stainless Steel',
      materials: ['304 Stainless Steel', 'No Plastic Inside', 'Silicone Cap', 'Double Wall Layer'],
      howMade: 'Step 1: Steel sheet is cut and moulded into bottle shape. Step 2: Double wall layer is made for insulation. Step 3: Polished and tested for leakage. No plastic is used inside, so water never touches plastic.',
      whyUseful: 'Plastic bottle water has micro-plastic chemicals which cause health problems. Steel bottle keeps water cold 24 hours and hot 12 hours. One bottle lasts 10 years - saves Rs.5000 per year on plastic bottles.',
      ecoImpact: '1 Bottle Saves 1000 Plastic Bottles Per Year | 100% Recyclable Steel | Zero Plastic Waste',
      benefits: ['24 Hrs Cold / 12 Hrs Hot', 'No Smell', 'Leak Proof', '10 Years Life'],
      usage: 'Carry daily - office, gym, travel. Wash with warm water once a week.'
    },
    {
      name: 'Cotton Tote Bag', category: 'Daily Needs', price: 'Rs.199', old: 'Rs.299', rating: '4.9', reviews: '2,800', image: 'assets/totebag.jpg',
      madeFrom: '100% Thick Cotton Canvas',
      materials: ['Cotton Canvas', 'Strong Cotton Handles', 'Inside Pocket', 'No Plastic Coating'],
      howMade: 'Step 1: Thick cotton cloth is cut into bag shape. Step 2: Stitched with double stitching by tailors. Step 3: Inside pocket is added. Step 4: Printed with natural dye. No plastic lining is used.',
      whyUseful: 'Plastic bag is used once and thrown. This bag can carry 10kg weight - vegetables, grocery, books. It folds small, fits in pocket. Washable and lasts 5 years.',
      ecoImpact: 'Saves 1000 Plastic Bags | Made From Cotton Waste | 100% Biodegradable After 5 Years',
      benefits: ['Carries 10kg', 'Washable', 'Stylish Look', 'Folds In Pocket'],
      usage: 'Carry for vegetables, grocery, college, office. Wash in cold water when dirty.'
    },
    {
      name: 'Organic Brown Rice - 2kg', category: 'Organic Food', price: 'Rs.249', old: 'Rs.349', rating: '4.9', reviews: '1,800', image: 'assets/https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800',
      madeFrom: '100% Organic Brown Rice - No Pesticide Farm',
      materials: ['Brown Rice', 'No Chemical Fertilizer', 'No Pesticide', 'Sun Dried'],
      howMade: 'Step 1: Rice is grown in farm without any chemical fertilizer or pesticide. Step 2: Cow dung and neem are used as natural fertilizer. Step 3: Rice is dried in sunlight and packed. It is NOT polished like white rice, so all vitamins stay.',
      whyUseful: 'White rice has no fibre, it increases sugar. Brown rice has high fibre, keeps stomach full for long time, controls sugar, helps in digestion and weight loss.',
      ecoImpact: 'Chemical Free Farming Saves Soil, Water And Birds | No Pesticide In Ground Water',
      benefits: ['High Fibre', 'Controls Sugar', 'Keeps Full Longer', 'Easy Digestion'],
      usage: 'Soak rice for 30 min in water, then cook in cooker for 3 whistles. Eat with dal and salad.'
    },
    {
      name: 'Soy Wax Scented Candle', category: 'Home Essentials', price: 'Rs.399', old: 'Rs.599', rating: '4.9', reviews: '760', image: 'assets/https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=800',
      madeFrom: 'Soy Wax + Cotton Wick + Lavender Essential Oil',
      materials: ['Soyabean Wax', 'Cotton Wick', 'Lavender Oil', 'Glass Jar'],
      howMade: 'Step 1: Wax is taken from soyabean oil. Step 2: Wax is melted and lavender oil is mixed. Step 3: Cotton wick is placed in glass jar. Step 4: Wax is poured and kept to set for 12 hours. Candle is handmade, not machine made.',
      whyUseful: 'Normal candles are made from petrol and give black smoke which causes headache and breathing problem. This candle gives no smoke, gives calm lavender smell, helps in good sleep and stress relief.',
      ecoImpact: 'No Black Smoke | Glass Jar Can Be Reused As Planter | Soy Is Plant Based - No Petrol Used',
      benefits: ['Calm Mind', 'No Smoke', 'Burns 40 Hours', 'Good For Sleep'],
      usage: 'Light for 1 hour in evening before sleeping. Keep away from kids and curtains.'
    },
    {
      name: 'Organic Cotton T-Shirt', category: 'Fashion', price: 'Rs.599', old: 'Rs.899', rating: '4.8', reviews: '1,400', image: 'assets/tshirt.jpg',
      madeFrom: '100% Organic Cotton - Natural Dye',
      materials: ['Organic Cotton', 'Natural Dye', 'No Polyester', 'No Chemical Colour'],
      howMade: 'Step 1: Cotton is grown without pesticide. Step 2: Cotton is made into thread on handloom. Step 3: Cloth is woven and dyed with natural colours from turmeric and indigo. Step 4: Stitched by local tailors.',
      whyUseful: 'Polyester clothes stick in sweat, cause allergy and smell. Cotton T-shirt is soft, breathable, cool in summer, absorbs sweat, no allergy. Lasts 3 years without fading.',
      ecoImpact: 'Saves 2700 Litres Water Per T-Shirt Vs Normal Cotton | No Chemical Dye In River | Supports Farmers',
      benefits: ['Soft & Breathable', 'No Allergy', 'No Shrinking', 'Best For Summer'],
      usage: 'Wash in cold water. Dry in shade, not direct sunlight, so colour stays bright.'
    },
    {
      name: 'Indoor Plants With Stand', category: 'Garden & Plants', price: 'Rs.599', old: 'Rs.899', rating: '4.8', reviews: '1,600', image: 'assets/stand.jpg',
      madeFrom: 'Live Plants + Bamboo Stand + Clay Pot',
      materials: ['Money Plant', 'Snake Plant', 'Bamboo Stand', 'Clay Pot', 'Cocopeat Soil'],
      howMade: 'Step 1: Plants are grown in nursery for 3 months. Step 2: Planted in clay pot with cocopeat soil. Step 3: Kept on handmade bamboo stand. Step 4: Packed in paper box for delivery - no plastic pot used.',
      whyUseful: 'Indoor plants purify home air, remove harmful gases, increase oxygen, reduce stress. Snake plant gives oxygen at night also - good for bedroom. Looks beautiful as home decoration.',
      ecoImpact: 'Purifies Air | Absorbs CO2 | Clay Pot Is 100% Natural | Bamboo Stand Is Biodegradable',
      benefits: ['Clean Air', 'Low Maintenance', 'Good For Sleep', 'Beautiful Decoration'],
      usage: 'Give water 2 times a week only. Keep near window for sunlight. Do not over water.'
    }
  ];
}