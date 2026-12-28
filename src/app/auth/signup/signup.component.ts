import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonIcon, IonInput, IonItem } from '@ionic/angular';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss'],
  imports: [IonButton, IonIcon, IonItem, IonInput, RouterLink],
})
export class SignupComponent {
  private readonly router = inject(Router);

  passwordVisible = false;

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  register(): void {
    this.router.navigate(['/login']);
  }
}
