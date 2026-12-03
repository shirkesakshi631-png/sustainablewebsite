import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css'
})
export class Contact {
  contactForm: FormGroup;
  errorMsg: string = '';
  successMsg: string = '';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.contactForm = this.fb.group({
      fullName: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]],
      questionAbout: ['General Question', Validators.required],
      message: ['', Validators.required]
    });
  }

  onSubmit() {
    this.errorMsg = '';
    this.successMsg = '';

    if (this.contactForm.invalid) {
      this.errorMsg = 'Please fill all fields correctly! Mobile must be 10 digits.';
      return;
    }

    const data = {
      fullName: this.contactForm.value.fullName,
      mobile: this.contactForm.value.mobile,
      email: this.contactForm.value.email,
      questionAbout: this.contactForm.value.questionAbout,
      message: this.contactForm.value.message
    };

    this.http.post('http://localhost:5000/api/contact', data).subscribe({
      next: (res: any) => {
        this.successMsg = 'Message Sent Successfully! We will call you back.';
        this.contactForm.reset({ questionAbout: 'General Question' });
      },
      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to send message';
      }
    });
  }
}