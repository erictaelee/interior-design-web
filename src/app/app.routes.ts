import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing';
import { Contact } from './pages/contact/contact';
import { Signup } from './pages/signup/signup';
import { Login } from './pages/login/login';

export const routes: Routes = [
  { path: '', component: Landing },
  { path: 'contact', component: Contact },
  { path: 'signup', component: Signup },
  { path: 'login', component: Login },
];
