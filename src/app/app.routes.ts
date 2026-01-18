import { Routes } from '@angular/router';
import { MainLayoutComponent } from './ui/templates/main-layout/main-layout.component';
import { HomePageComponent } from './pages/home/home.component';
import { LoginPageComponent } from './pages/login/login.component';
import { CoursePlayerPageComponent } from './pages/course-player/course-player.component';
import { MyCoursesPageComponent } from './pages/my-courses/my-courses.component';
import { SettingsPageComponent } from './pages/settings/settings.component';
import { LandingPageComponent } from './pages/landing/landing.component';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: LandingPageComponent,
  },
  {
    path: 'app',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: HomePageComponent },
      { path: 'courses', component: MyCoursesPageComponent },
      { path: 'settings', component: SettingsPageComponent },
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
