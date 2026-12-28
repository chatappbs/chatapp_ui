import type { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonIcon, IonInput, IonItem } from '@ionic/angular';

import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  imports: [FormsModule, IonButton, IonIcon, IonItem, IonInput, RouterLink],
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  email = '';
  password = '';
  passwordVisible = false;
  isSubmitting = false;
  loginError = '';

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  login(): void {
    if (this.isSubmitting) {
      return;
    }

    if (!this.email.trim() || !this.password) {
      this.loginError = 'Enter your email and password.';
      return;
    }

    this.loginError = '';
    this.isSubmitting = true;
    this.authService.login(this.email.trim(), this.password).subscribe({
      next: () => {
        this.isSubmitting = false;
        void this.router.navigate(['/chatdashboard']);
      },
      error: (error: HttpErrorResponse) => {
        this.isSubmitting = false;
        this.loginError =
          error.status === 0
            ? 'Unable to connect to the login service. Please try again.'
            : 'Invalid email or password.';
      },
    });
  }
}
