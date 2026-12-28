import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonIcon } from '@ionic/angular';

@Component({
  selector: 'app-status',
  templateUrl: './status.component.html',
  styleUrls: ['./status.component.scss'],
  imports: [IonIcon, RouterLink],
})
export class StatusComponent {
  statuses = [
    { name: 'Priya Sharma', time: '2m ago', avatar: 'https://i.pravatar.cc/96?img=47' },
    { name: 'Rahul Kumar', time: '15m ago', avatar: 'https://i.pravatar.cc/96?img=12' },
    { name: 'Anjali', time: '1h ago', avatar: 'https://i.pravatar.cc/96?img=32' },
  ];
}
