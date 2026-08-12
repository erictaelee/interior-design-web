import { Component, inject, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { FormsModule } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { firstValueFrom } from "rxjs";
import { AuthService } from "../../core/services/auth.service";

@Component({
  selector: "app-signup",
  imports: [FormsModule, RouterLink],
  templateUrl: "./signup.html",
  styleUrl: "./signup.scss",
})
export class Signup {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  formData = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    budget: "",
    status: "",
  };

  successMessage = signal("");
  errorMessage = signal("");
  isSubmitting = signal(false);
  isSubmitted = signal(false);

  async submitSignup() {
    if (this.formData.password !== this.formData.confirmPassword) {
      this.errorMessage.set("Passwords do not match.");
      return;
    }

    this.isSubmitting.set(true);
    this.successMessage.set("");
    this.errorMessage.set("");

    try {
      // Step 1: Create the account in Firebase (it owns the password)
      const credential = await this.authService.signUp(this.formData.email, this.formData.password);

      // Step 2: Save the profile to our database, linked by the Firebase UID
      await firstValueFrom(
        this.http.post("http://localhost:5001/api/users", {
          firebaseUid: credential.user.uid,
          firstName: this.formData.firstName,
          lastName: this.formData.lastName,
          email: this.formData.email,
          phone: this.formData.phone,
          budget: this.formData.budget,
          status: this.formData.status,
        })
      );

      this.successMessage.set("Account created successfully!");
      this.isSubmitted.set(true);
    } catch (err: any) {
      this.errorMessage.set(this.describeError(err));
    } finally {
      this.isSubmitting.set(false);
    }
  }

  private describeError(err: any): string {
    switch (err?.code) {
      case "auth/email-already-in-use":
        return "This email is already registered.";
      case "auth/weak-password":
        return "Password must be at least 6 characters.";
      case "auth/invalid-email":
        return "Please enter a valid email address.";
      default:
        // No Firebase error code means the failure came from our own API
        return err?.code
          ? "Sign up failed. Please try again."
          : "Your account was created, but we couldn't save your profile. Please contact support.";
    }
  }
}
