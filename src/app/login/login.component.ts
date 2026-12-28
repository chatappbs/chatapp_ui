import { Component } from '@angular/core';
import { IonInput, IonItem, IonIcon } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  imports: [IonIcon, IonItem, IonInput],
})
export class LoginComponent {
  constructor() {}

}
