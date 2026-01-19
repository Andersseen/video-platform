import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { UserDropdownComponent } from '../../components/user-dropdown/user-dropdown.component';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { AuthStore } from '../../core/auth/auth.store';
import { UiNavbarComponent } from '../../ui/ui-navbar/ui-navbar.component';
import { UiIconComponent } from '../../ui/ui-icon/ui-icon.component';
import { ThemeService } from '../../core/services/theme.service';
import { UiButtonComponent } from '../../ui/ui-button/ui-button.component'; // Ensure button is available for toggle if needed, or clickable icon

@Component({
  selector: 'app-main-layout',
  imports: [
    CommonModule,
    RouterOutlet,
    UserDropdownComponent,
    SidebarComponent,
    UiNavbarComponent,
    UiIconComponent,
  ],
  template: `
    <div
      class="flex h-screen bg-surface-50 dark:bg-surface-900 overflow-hidden transition-colors duration-200"
    >
      <!-- Sidebar (Hidden on mobile for now, or simplified) -->
      <app-sidebar class="hidden md:flex w-64 shrink-0"></app-sidebar>

      <!-- Main Content Area -->
      <div class="flex-1 flex flex-col min-w-0">
        <ui-navbar>
          <!-- Brand / Left (Mobile Menu) -->
          <div brand class="flex items-center gap-2">
            <button
              class="md:hidden p-2 -ml-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            >
              <ui-icon name="menu" [size]="24" />
            </button>
            <!-- Breadcrumbs or Title could go here -->
          </div>

          <!-- Actions / Right -->
          <div actions class="flex items-center gap-2 md:gap-4">
            <!-- Theme Toggle -->
            <button
              (click)="themeService.toggleTheme()"
              class="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
              [title]="
                themeService.theme() === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'
              "
            >
              <ui-icon [name]="themeService.theme() === 'dark' ? 'sun' : 'moon'" [size]="20" />
            </button>

            <!-- User -->
            <app-user-dropdown
              [userName]="auth.user()?.email || 'User'"
              [userEmail]="auth.user()?.email || ''"
            />
          </div>
        </ui-navbar>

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
  auth = inject(AuthStore);
  themeService = inject(ThemeService);
}
