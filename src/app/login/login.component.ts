import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonIcon, IonInput, IonItem } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  imports: [IonButton, IonIcon, IonItem, IonInput, RouterLink],
})
export class LoginComponent {
  passwordVisible = false;

  constructor(private readonly router: Router) {}

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  login(): void {
    this.router.navigate(['/chatdashboard']);
  }
}
