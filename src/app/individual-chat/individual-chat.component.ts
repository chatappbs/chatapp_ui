import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonIcon } from '@ionic/angular';

@Component({
  selector: 'app-individual-chat',
  templateUrl: './individual-chat.component.html',
  styleUrls: ['./individual-chat.component.scss'],
  imports: [IonIcon, RouterLink],
})
export class IndividualChatComponent {
  private readonly route = inject(ActivatedRoute);

  name = this.route.snapshot.paramMap.get('name') ?? 'Priya Sharma';
  avatar = 'https://i.pravatar.cc/96?img=47';
}
