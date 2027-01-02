import { Routes } from '@angular/router';
import { Collection } from './collection/collection';
import { Home } from './home/home';
import { PAGES, PROFILE } from './profile';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Home, title: `${PROFILE.name}, ${PROFILE.jobTitle}` },
  ...PAGES.map((page) => ({
    path: page.path,
    component: Collection,
    title: `${page.title}, ${PROFILE.name}`,
    data: { page },
  })),
  { path: '**', redirectTo: '' },
];
