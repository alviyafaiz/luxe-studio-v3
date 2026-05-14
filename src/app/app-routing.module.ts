import { Routes } from '@angular/router';

export const APP_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/hero/hero.component').then(m => m.HeroComponent),
    title: 'Home | Luxe Makeup Salon'
  },
  {
    path: 'services',
    loadComponent: () => import('./components/services/services.component').then(m => m.ServicesComponent),
    title: 'Our Services | Luxe Makeup Salon'
  },
  {
    path: 'portfolio',
    loadComponent: () => import('./components/portfolio/portfolio.component').then(m => m.PortfolioComponent),
    title: 'Pinned Works | Luxe Makeup Salon'
  },
  {
    path: 'contact',
    loadComponent: () => import('./components/contact/contact.component').then(m => m.ContactComponent),
    title: 'Book Now | Luxe Makeup Salon'
  },
  {
    path: '**', // Redirect any typos back to home
    redirectTo: ''
  }
];