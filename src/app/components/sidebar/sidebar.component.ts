import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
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
    <ui-sidebar class="h-full" [collapsed]="collapsed()">
      <!-- Header -->
      <div
        header
        class="flex items-center gap-2 font-bold text-xl text-primary-600 dark:text-primary-400 w-full overflow-hidden"
      >
        <ui-icon name="book-open" class="text-primary-600 dark:text-primary-400 shrink-0" />
        <span [class.hidden]="collapsed()">VideoPlatform</span>
      </div>

      <!-- Navigation Content -->
      <div class="flex flex-col gap-1">
        <ui-sidebar-item
          routerLink="/app/dashboard"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{ exact: true }"
          [collapsed]="collapsed()"
        >
          <ui-icon icon name="home" [size]="20" />
          <span>Dashboard</span>
        </ui-sidebar-item>

        <ui-sidebar-item
          routerLink="/app/courses"
          routerLinkActive="active"
          [collapsed]="collapsed()"
        >
          <ui-icon icon name="search" [size]="20" />
          <span>Browse Courses</span>
        </ui-sidebar-item>

        <ui-sidebar-item
          routerLink="/app/my-courses"
          routerLinkActive="active"
          [collapsed]="collapsed()"
        >
          <ui-icon icon name="book-open" [size]="20" />
          <span>My Learning</span>
        </ui-sidebar-item>

        <div
          class="pt-4 pb-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider transition-opacity duration-200"
          [class.opacity-0]="collapsed()"
          [class.hidden]="collapsed()"
        >
          Account
        </div>

        <ui-sidebar-item
          routerLink="/app/settings"
          routerLinkActive="active"
          [collapsed]="collapsed()"
        >
          <ui-icon icon name="settings" [size]="20" />
          <span>Settings</span>
        </ui-sidebar-item>

        @if (auth.isAdmin()) {
          <div
            class="pt-4 pb-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider transition-opacity duration-200"
            [class.opacity-0]="collapsed()"
            [class.hidden]="collapsed()"
          >
            Admin
          </div>

          <ui-sidebar-item
            routerLink="/app/admin"
            routerLinkActive="active"
            [collapsed]="collapsed()"
          >
            <ui-icon icon name="user" [size]="20" />
            <span>Admin Dashboard</span>
          </ui-sidebar-item>
        }
      </div>

      <!-- Footer (Promotion + Toggle) -->
      <div footer class="flex flex-col gap-4">
        @if (!collapsed()) {
          <div
            class="bg-primary-50 dark:bg-primary-900/10 p-4 rounded-xl border border-primary-100 dark:border-primary-900/20"
          >
            <h4 class="font-bold text-primary-700 dark:text-primary-300 text-sm mb-1">
              Upgrade to Pro
            </h4>
            <p class="text-xs text-muted-foreground mb-3">Get unlimited access to all courses.</p>
            <button
              class="w-full py-1.5 px-3 bg-primary-600 hover:bg-primary-700 text-white text-xs font-medium rounded-lg transition-colors shadow-sm"
            >
              Upgrade Now
            </button>
          </div>
        }

        <!-- Collapse Toggle -->
        <button
          (click)="toggleCollapse()"
          class="flex items-center justify-center p-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors w-full"
          [title]="collapsed() ? 'Expand Sidebar' : 'Collapse Sidebar'"
        >
          <ui-icon
            [name]="collapsed() ? 'chevron-right' : 'chevron-down'"
            [class.rotate-90]="collapsed()"
            [size]="20"
          />
        </button>
      </div>
    </ui-sidebar>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  auth = inject(AuthStore);
  collapsed = signal(false);

  toggleCollapse() {
    this.collapsed.update((v) => !v);
  }
}
