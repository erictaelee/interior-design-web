import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  private authService = inject(AuthService);
  private router = inject(Router);

  isMenuOpen = signal(false);

  // Expose auth state to the template
  readonly isAuthReady = this.authService.isAuthReady;
  readonly isLoggedIn = this.authService.isLoggedIn;

  /**
   * Firebase only knows the email — the user's real name lives in our own
   * database. Until GET /api/users/me exists, show the part before the @.
   */
  readonly displayName = computed(() => {
    const email = this.authService.currentUser()?.email;
    return email ? email.split('@')[0] : '';
  });

  toggleMenu() {
    this.isMenuOpen.update((open) => !open);
  }

  async logout() {
    await this.authService.logout();
    this.isMenuOpen.set(false);
    this.router.navigate(['/']);
  }
}
