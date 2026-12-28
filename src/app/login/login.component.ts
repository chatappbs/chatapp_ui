import { Component } from '@angular/core';
import { IonButton, IonIcon, IonInput, IonItem } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  imports: [IonButton, IonIcon, IonItem, IonInput],
})
export class LoginComponent {
  passwordVisible = false;

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }
}
