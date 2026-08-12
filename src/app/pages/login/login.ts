import { Component, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from "../../core/services/auth.service";

@Component({
  selector: "app-login",
  imports: [FormsModule, RouterLink],
  templateUrl: "./login.html",
  styleUrl: "./login.scss",
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  formData = {
    email: "",
    password: "",
  };

  isSubmitting = signal(false);
  errorMessage = signal("");

  async submitLogin() {
    this.isSubmitting.set(true);
    this.errorMessage.set("");

    try {
      await this.authService.login(this.formData.email, this.formData.password);
      this.router.navigate(["/"]);
    } catch (err: any) {
      this.errorMessage.set(this.describeError(err));
    } finally {
      this.isSubmitting.set(false);
    }
  }

  private describeError(err: any): string {
    switch (err?.code) {
      case "auth/invalid-credential":
      case "auth/user-not-found":
      case "auth/wrong-password":
        return "Invalid email or password.";
      case "auth/too-many-requests":
        return "Too many failed attempts. Please try again later.";
      case "auth/user-disabled":
        return "This account has been disabled.";
      case "auth/network-request-failed":
        return "Network error. Please check your connection.";
      default:
        return "Something went wrong. Please try again.";
    }
  }
}
