import { Routes } from '@angular/router';
import { MainLayoutComponent } from './ui/templates/main-layout/main-layout.component';
import { HomePageComponent } from './pages/home/home.component';
import { LoginPageComponent } from './pages/login/login.component';
import { CoursePlayerPageComponent } from './pages/course-player/course-player.component';

export class AppRoutes extends MainLayoutComponent {} // Just a dirty hack for imports? No, just use export const routes

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', component: HomePageComponent },
      { path: 'course/:id', component: CoursePlayerPageComponent },
    ],
  },
  {
    path: 'login',
    component: LoginPageComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
