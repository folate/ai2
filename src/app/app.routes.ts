import { Routes } from '@angular/router';
import {Details} from './details/details';
import {NotFound} from './not-found/not-found';
import {Locations} from './locations/locations';

export const routes: Routes = [
  {
    path: '',
    component: Locations,
    title: 'Locations',
  },
  {
    path: 'details/:id',
    component: Details,
    title: 'Details',
  },
  {
    path: '**',
    component: NotFound,
    title: 'Not Found',
  }
];
