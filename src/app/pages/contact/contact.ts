import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);

  formData = {
    name: '',
    email: '',
    phone: '',
    message: '',
    source: 'contact_form',
  };

  successMessage = '';
  errorMessage = '';
  isSubmitting = false;
  isSubmitted = false;

  submitInquiry() {
    this.isSubmitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.http.post('http://localhost:5001/api/inquiries', this.formData)
      .subscribe({
        next: (result) => {
          this.successMessage = "Message sent successfully!";
          this.isSubmitting = false;
          this.isSubmitted = true;
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.errorMessage = "Something went wrong. Please try again.";
          this.isSubmitting = false;
          this.cdr.detectChanges();
        }
      });
  }
}
