import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthStore } from '../../core/auth/auth.store';
import {
  UiSidebarComponent,
  UiSidebarItemComponent,
} from '../../ui/ui-sidebar/ui-sidebar.component';
import { UiIconComponent } from '../../ui/ui-icon/ui-icon.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    UiSidebarComponent,
    UiSidebarItemComponent,
    UiIconComponent,
  ],
  template: `
    <ui-sidebar class="h-full">
      <!-- Header -->
      <div
        header
        class="flex items-center gap-2 font-bold text-xl text-primary-600 dark:text-primary-400 w-full"
      >
        <ui-icon name="book-open" class="text-primary-600 dark:text-primary-400" />
        <span>VideoPlatform</span>
      </div>

      <!-- Navigation Content -->
      <div class="flex flex-col gap-1">
        <ui-sidebar-item
          routerLink="/app/dashboard"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{ exact: true }"
        >
          <ui-icon icon name="home" [size]="20" />
          <span>Dashboard</span>
        </ui-sidebar-item>

        <ui-sidebar-item routerLink="/app/courses" routerLinkActive="active">
          <ui-icon icon name="search" [size]="20" />
          <span>Browse Courses</span>
        </ui-sidebar-item>

        <ui-sidebar-item routerLink="/app/my-courses" routerLinkActive="active">
          <ui-icon icon name="book-open" [size]="20" />
          <span>My Learning</span>
        </ui-sidebar-item>

        <div
          class="pt-4 pb-2 px-3 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider"
        >
          Account
        </div>

        <ui-sidebar-item routerLink="/app/settings" routerLinkActive="active">
          <ui-icon icon name="settings" [size]="20" />
          <span>Settings</span>
        </ui-sidebar-item>

        @if (auth.isAdmin()) {
          <div
            class="pt-4 pb-2 px-3 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider"
          >
            Admin
          </div>
          <ui-sidebar-item routerLink="/app/admin" routerLinkActive="active">
            <ui-icon icon name="user" [size]="20" />
            <span>Admin Dashboard</span>
          </ui-sidebar-item>
        }
      </div>

      <!-- Footer (Promotion) -->
      <div footer>
        <div
          class="bg-primary-50 dark:bg-primary-900/30 p-4 rounded-xl border border-primary-100 dark:border-primary-800"
        >
          <h4 class="font-bold text-primary-700 dark:text-primary-300 text-sm mb-1">
            Upgrade to Pro
          </h4>
          <p class="text-xs text-primary-600/80 dark:text-primary-400/80 mb-3">
            Get unlimited access to all courses.
          </p>
          <button
            class="w-full py-1.5 px-3 bg-primary-600 hover:bg-primary-700 text-white text-xs font-medium rounded-lg transition-colors shadow-sm"
          >
            Upgrade Now
          </button>
        </div>
      </div>
    </ui-sidebar>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  auth = inject(AuthStore);
}
