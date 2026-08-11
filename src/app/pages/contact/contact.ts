import { Component, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { HttpClient } from "@angular/common/http";
import { firstValueFrom } from "rxjs";

@Component({
  selector: "app-contact",
  imports: [FormsModule],
  templateUrl: "./contact.html",
  styleUrl: "./contact.scss",
})
export class Contact {
  private http = inject(HttpClient);

  formData = {
    name: "",
    email: "",
    phone: "",
    message: "",
    source: "contact_form",
  };

  successMessage = signal("");
  errorMessage = signal("");
  isSubmitting = signal(false);
  isSubmitted = signal(false);

  async submitInquiry() {
    this.isSubmitting.set(true);
    this.successMessage.set("");
    this.errorMessage.set("");

    try {
      await firstValueFrom(this.http.post("http://localhost:5001/api/inquiries", this.formData));
      this.successMessage.set("Message sent successfully!");
      this.isSubmitted.set(true);
    } catch {
      this.errorMessage.set("Something went wrong. Please try again.");
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
