import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Home',
    pathMatch: 'full',
    loadComponent: () => import('./home/home-page').then((m) => m.HomePage),
  },
  {
    path: 'children',
    title: 'The list',
    loadComponent: () => import('./children/children-page').then((m) => m.ChildrenPage),
  },
  {
    path: 'children/:id',
    title: 'A child on the list',
    loadComponent: () => import('./children/child-page').then((m) => m.ChildPage),
  },
  {
    path: 'toys',
    title: 'Toy catalog',
    loadComponent: () => import('./toys/toys-page').then((m) => m.ToysPage),
  },
  { path: '**', redirectTo: '' },
];
