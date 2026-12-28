import type { Routes } from '@angular/router';

import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { ChatdashboardComponent } from './chatdashboard/chatdashboard.component';
import { StatusComponent } from './status/status.component';
import { IndividualChatComponent } from './individual-chat/individual-chat.component';
import { CallsListComponent } from './calls-list/calls-list.component';

export const routes: Routes = [
  {
    path:'', 
    component: SignupComponent,
  },
  {
    path: 'signup',
    component: SignupComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'chatdashboard',
    component: ChatdashboardComponent,
  },
  {
    path: 'status',
    component: StatusComponent,
  },
  {
    path: 'individual-chat/:name',
    component: IndividualChatComponent,
  },
  {
    path: 'calls-list',
    component: CallsListComponent,
  },
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
];
