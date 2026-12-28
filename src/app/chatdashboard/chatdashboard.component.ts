import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonIcon } from '@ionic/angular';

interface Chat {
  name: string;
  message: string;
  time: string;
  unread?: number;
  avatar?: string;
  icon?: string;
  iconBackground?: string;
}

@Component({
  selector: 'app-chatdashboard',
  templateUrl: './chatdashboard.component.html',
  styleUrls: ['./chatdashboard.component.scss'],
  imports: [IonIcon, RouterLink],
})
export class ChatdashboardComponent {
  private readonly router = inject(Router);

  chats: Chat[] = [
    {
      name: 'Priya Sharma',
      message: 'See you soon! ',
      time: '1:24 PM',
      unread: 2,
      avatar: 'https://i.pravatar.cc/96?img=47',
    },
    {
      name: 'Rahul Kumar',
      message: 'Okay, sounds good!',
      time: '12:30 PM',
      avatar: 'https://i.pravatar.cc/96?img=12',
    },
    {
      name: 'Family Group',
      message: 'Mom: Dinner ready',
      time: '11:30 AM',
      unread: 1,
      icon: 'people',
      iconBackground: '#f0f1f5',
    },
    {
      name: 'Office Team',
      message: 'Meeting at 4 PM',
      time: '10:20 AM',
      icon: 'people',
      iconBackground: '#4f96fa',
    },
    {
      name: 'Anjali',
      message: 'Thanks!',
      time: 'Yesterday',
      avatar: 'https://i.pravatar.cc/96?img=32',
    },
    {
      name: 'Tech Friends',
      message: 'Nice project!',
      time: 'Yesterday',
      avatar: 'https://i.pravatar.cc/96?img=11',
    },
  ];

  openChat(chat: Chat): void {
    this.router.navigate(['/individual-chat', chat.name]);
  }
}
