import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { UiUserDropdownComponent } from '../../molecules/ui-user-dropdown/ui-user-dropdown.component';
import { UiSidebarComponent } from '../../molecules/ui-sidebar/ui-sidebar.component';
import { AuthStore } from '../../../core/auth/auth.store';

@Component({
  selector: 'app-main-layout',
  imports: [CommonModule, RouterOutlet, UiUserDropdownComponent, UiSidebarComponent],
  template: `
    <div class="flex h-screen bg-slate-50 dark:bg-slate-900 overflow-hidden">
      <!-- Sidebar (Hidden on mobile for now, or simplified) -->
      <ui-sidebar class="hidden md:flex w-64 shrink-0"></ui-sidebar>

      <!-- Main Content Area -->
      <div class="flex-1 flex flex-col min-w-0">
        <!-- Topbar -->
        <header
          class="h-16 flex items-center justify-between px-4 md:px-8 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
        >
          <!-- Mobile Menu Dummy Trigger -->
          <button class="md:hidden p-2 -ml-2 text-slate-500 hover:text-slate-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </button>

          <!-- Spacer or Breadcrumb Area -->
          <div class="flex-1"></div>

          <!-- User Actions -->
          <div class="flex items-center gap-4">
            <ui-user-dropdown
              [userName]="auth.user()?.email || 'User'"
              [userEmail]="auth.user()?.email || ''"
            />
          </div>
        </header>

        <!-- Scrollable Content -->
        <main class="flex-1 overflow-y-auto p-4 md:p-8">
          <div class="mx-auto max-w-6xl">
            <router-outlet></router-outlet>
          </div>
        </main>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayoutComponent {
  constructor(public auth: AuthStore) {}
}
