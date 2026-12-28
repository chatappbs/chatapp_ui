import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonIcon } from '@ionic/angular';

interface CallEntry {
  name: string;
  detail: string;
  avatar?: string;
  initials?: string;
  type: 'video' | 'incoming' | 'outgoing' | 'missed';
  iconBackground?: string;
}

@Component({
  selector: 'app-calls-list',
  templateUrl: './calls-list.component.html',
  styleUrls: ['./calls-list.component.scss'],
  imports: [IonIcon, RouterLink],
})
export class CallsListComponent {
  callEntries: CallEntry[] = [
    { name: 'Priya Sharma', detail: 'Video Call · 10:24 AM', avatar: 'https://i.pravatar.cc/96?img=47', type: 'video' },
    { name: 'Rahul Kumar', detail: 'Incoming Call · 09:52 AM', avatar: 'https://i.pravatar.cc/96?img=12', type: 'incoming' },
    { name: 'Family Group', detail: 'Outgoing Call · Yesterday', initials: 'people', type: 'outgoing', iconBackground: '#4f96fa' },
    { name: 'Anjali', detail: 'Missed Call · Yesterday', avatar: 'https://i.pravatar.cc/96?img=32', type: 'missed' },
    { name: 'Vikram', detail: 'Outgoing Call · Dec 18', avatar: 'https://i.pravatar.cc/96?img=11', type: 'outgoing' },
    { name: 'Sneha', detail: 'Video Call · Dec 17', avatar: 'https://i.pravatar.cc/96?img=44', type: 'video' },
    { name: 'Suresh', detail: 'Incoming Call · Dec 16', initials: 'S', type: 'incoming', iconBackground: '#4f96fa' },
    { name: 'Kiran', detail: 'Missed Call · Dec 15', avatar: 'https://i.pravatar.cc/96?img=13', type: 'missed' },
  ];
}
