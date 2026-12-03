import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-give-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="container">
    <button class="back-btn">← Back</button>
    <div class="feedback-card">
      <h1>Give Feedback</h1>
      <p class="subtitle">Be honest. We can handle it. Maybe.</p>

      <h3>1. How's Your Order?</h3>
      <p class="small">Quick Tap - Tap All That Apply</p>
      <div class="tags">
        <button type="button" class="tag" *ngFor="let t of allTags"
          [class.selected]="selectedTags.includes(t)"
          (click)="toggleTag(t)">{{ t }}</button>
      </div>

      <h3>2. What's Your Mood Right Now?</h3>
      <div class="moods">
        <button type="button" class="mood" *ngFor="let m of moods"
          [class.selected]="selectedMood === m.name"
          (click)="selectMood(m.name)">
          <span>{{ m.emoji }}</span><b>{{ m.name }}</b><small>{{ m.desc }}</small>
        </button>
      </div>

      <h3>Next - Write Something →</h3>
      <textarea [(ngModel)]="message" placeholder="Tell us more..."></textarea>

      <button (click)="submitFeedback()" class="submit-btn">Submit Feedback →</button>
      <p class="msg">{{ msg }}</p>
    </div>
  </div>
  `,
  styles: [`
    .container{max-width:900px;margin:20px auto;padding:0 15px}
    .back-btn{background:#fff;border:1px solid #ddd;padding:7px 15px;border-radius:20px;cursor:pointer;margin-bottom:15px}
    .feedback-card{background:#fff;border-radius:20px;padding:25px;box-shadow:0 5px 20px rgba(0,0,0,0.06)}
    .subtitle{color:#777;margin:5px 0 20px}
    .tags{display:flex;flex-wrap:wrap;gap:10px}
    .tag{padding:9px 16px;border-radius:20px;border:1px solid #ddd;background:#fff;cursor:pointer}
    .tag.selected{background:#e8f5e9;border-color:#2e7d32;color:#2e7d32;font-weight:700}
    .moods{display:flex;gap:12px;flex-wrap:wrap}
    .mood{width:150px;padding:15px 10px;border:1px solid #eee;border-radius:15px;background:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}
    .mood span{font-size:30px}
    .mood small{color:#999;font-size:11px;text-align:center}
    .mood.selected{background:#fff8e1;border:2px solid #ffb300}
    textarea{width:100%;height:120px;padding:12px;border-radius:12px;border:1px solid #ddd;resize:none}
    .submit-btn{width:100%;margin-top:15px;padding:14px;background:#2e7d32;color:#fff;border:none;border-radius:12px;font-size:16px;font-weight:700;cursor:pointer}
    .msg{text-align:center;margin-top:10px;color:green;font-weight:700}
  `]
})
export class GiveFeedback {
  selectedTags: string[] = [];
  selectedMood: string = "";
  message: string = "";
  msg: string = "";

  allTags = ['Fast Delivery', 'Good Packaging', 'Nice Quality', 'Rider Was Nice', 'Too Slow', 'Price High', 'App is Cool'];

  moods = [
    { name: 'Angry', emoji: '😡', desc: 'I will break my phone' },
    { name: 'Meh', emoji: '😐', desc: 'Okay, I guess. Meh' },
    { name: 'Happy', emoji: '😊', desc: 'Good, I liked it' },
    { name: 'Loved It', emoji: '😍', desc: 'I want to marry this app' },
    { name: 'Mind Blown', emoji: '🤯', desc: 'Woah!' }
  ];

  toggleTag(tag: string) {
    const index = this.selectedTags.indexOf(tag);
    if (index === -1) this.selectedTags.push(tag);
    else this.selectedTags.splice(index, 1);
  }

  selectMood(mood: string) { this.selectedMood = mood; }

  async submitFeedback() {
    if (this.selectedTags.length === 0) { alert('Please select at least 1 tag!'); return; }
    if (!this.selectedMood) { alert('Please select your mood!'); return; }
    if (!this.message.trim()) { alert('Please write something!'); return; }

    try {
      const res = await fetch('http://localhost:5000/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderRating: this.selectedTags.join(', '), tags: this.selectedTags, mood: this.selectedMood, message: this.message })
      });
      const data: any = await res.json();
      this.msg = data.message;
      alert('Feedback Sent Successfully!');
      this.selectedTags = []; this.selectedMood = ""; this.message = "";
    } catch (err) { alert('Backend band ahe!'); }
  }
}