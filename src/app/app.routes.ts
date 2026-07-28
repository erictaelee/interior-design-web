import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Landing },
  { path: 'contact', component: Contact },
];
