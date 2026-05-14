import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
})
export class ContactComponent {
  contactForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', Validators.required]
  });
  constructor(private fb: FormBuilder) {}
  // isSending = false;

  // async sendEmail() {
  //   this.isSending = true;
    
  //   // Simulating an API call/EmailJS
  //   setTimeout(() => {
  //     this.isSending = false;
  //     alert('✨ Glam Request Received! Check your email for confirmation.');
  //     this.contactForm.reset();
  //   }, 2000);
  // }

  isSubmitting = false;

  onSumbit(form: any) {
    if (form.valid) {
      this.isSubmitting = true;
      setTimeout(() => {
        alert('Thank you! Your glam request has been sent to our team.');
        this.isSubmitting = false;
        form.reset();
      }, 2000);
    }
  }




  // sendEmail() {
  //   // Pro Tip: Use Formspree or EmailJS here to get the email in your inbox
  //   console.log("Sending glam request:", this.contactForm.value);
  //   alert("Sent! We'll contact you shortly.");
  //   this.contactForm.reset();
  // }

}

