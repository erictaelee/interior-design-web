import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing';
import { Contact } from './pages/contact/contact';
import { Signup } from './pages/signup/signup';
import { Login } from './pages/login/login';
import { Services } from './pages/services/services';
import { About } from './pages/about/about';
import { Portfolio } from './pages/portfolio/portfolio';

export const routes: Routes = [
  { path: '', component: Landing },
  { path: 'portfolio', component: Portfolio },
  { path: 'services', component: Services },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'signup', component: Signup },
  { path: 'login', component: Login },

  // Catch-all: any unknown path goes home. Replace with a real 404 page later.
  // The '**' route must stay LAST — Angular matches top to bottom and stops
  // at the first hit, so anything below this would be unreachable.
  { path: '**', redirectTo: '' },
];
