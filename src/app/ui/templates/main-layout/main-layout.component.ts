import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { UiTypographyComponent } from '../../atoms/ui-typography/ui-typography.component';
import { UiUserDropdownComponent } from '../../molecules/ui-user-dropdown/ui-user-dropdown.component';
import { AuthStore } from '../../../core/auth/auth.store';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, UiTypographyComponent, UiUserDropdownComponent],
  template: `
    <div class="min-h-screen bg-slate-50 dark:bg-slate-900">
      <!-- Navbar -->
      <header
        class="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80"
      >
        <div class="container flex h-16 items-center justify-between mx-auto px-4 md:px-8">
          <a routerLink="/" class="flex items-center gap-2">
            <!-- Logo Icon could go here -->
            <ui-typography variant="h3" class="text-primary-600">VideoPlatform</ui-typography>
          </a>

          <div class="flex items-center gap-4">
            <ng-container *ngIf="auth.isAuthenticated(); else loginBtn">
              <ui-user-dropdown
                [userName]="auth.user()?.email || 'User'"
                [userEmail]="auth.user()?.email || ''"
              ></ui-user-dropdown>
            </ng-container>
            <ng-template #loginBtn>
              <a
                routerLink="/login"
                class="text-sm font-medium text-slate-700 hover:text-primary-600 dark:text-slate-300"
              >
                Sign In
              </a>
            </ng-template>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="container mx-auto px-4 py-8 md:px-8">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayoutComponent {
  constructor(public auth: AuthStore) {}
}
