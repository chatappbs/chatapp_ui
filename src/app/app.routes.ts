import type { Routes } from '@angular/router';

import { authGuard } from './auth/auth.guard';
import { LoginComponent } from './auth/login/login.component';
import { SignupComponent } from './auth/signup/signup.component';
import { CallsListComponent } from './calls-list/calls-list.component';
import { ChatdashboardComponent } from './chatdashboard/chatdashboard.component';
import { IndividualChatComponent } from './individual-chat/individual-chat.component';
import { StatusComponent } from './status/status.component';

export const routes: Routes = [
  {
    path: '',
    component: LoginComponent,
  },
  {
    path: 'signup',
    component: SignupComponent,
  },
  {
    path: 'chatdashboard',
    component: ChatdashboardComponent,
    canActivate: [authGuard],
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
