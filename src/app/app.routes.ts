import { Routes } from '@angular/router';
import { Welcome } from './pages/welcome/welcome';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { NoHeader } from './components/no-header/no-header';
import { MainLayout } from './components/main-layout/main-layout';
import { DetalhesProduto } from './pages/detalhes-produto/detalhes-produto';
import { Carrinho } from './pages/carrinho/carrinho';

export const routes: Routes = [
  {
    path: '',
    component: NoHeader,
    children: [
      { path: '', component: Welcome },
      { path: 'login', component: Login },
    ],
  },
  {
    path: '',
    children: [{ path: 'home', component: Home }],
  },
  {
    path: '',
    children: [{ path: 'detalhe-produto/:id', component: DetalhesProduto }],
  },
  {
    path: '',
    children: [{ path: 'carrinho', component: Carrinho }],
  },
];
