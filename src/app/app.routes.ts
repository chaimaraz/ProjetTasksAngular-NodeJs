import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { LstTicketsAgentComponent } from './components/agent/lst-tickets-agent/lst-tickets-agent.component';
import { UsersComponent } from './components/admin/users/users.component';
import { ErrorPageComponent } from './components/error-page/error-page.component';
import { adminGuard, agentGuard, employeGuard } from './services/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'error', component: ErrorPageComponent },
  
  { 
    path: 'users', 
    component: UsersComponent, 
    canActivate: [adminGuard] 
  },
  
  { 
    path: 'lstTachesAgent', 
    component: LstTicketsAgentComponent, 
    canActivate: [agentGuard] 
  },
  
  { path: '**', component: ErrorPageComponent }
];