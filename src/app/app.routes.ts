import { Routes } from '@angular/router';
import { Welcome } from './pages/welcome/welcome';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { NoHeader } from './components/no-header/no-header';
import { MainLayout } from './components/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: NoHeader,
    children: [
      { path: '', component: Welcome },
      { path: 'login', component: Login }
    ]
  },
  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'home', component: Home }
    ]
  }

];
