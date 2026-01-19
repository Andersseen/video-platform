import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UiButtonComponent } from '../../ui/ui-button/ui-button.component';
import { UiTypographyComponent } from '../../ui/ui-typography/ui-typography.component';
import { UiIconComponent } from '../../ui/ui-icon/ui-icon.component';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterLink, UiButtonComponent, UiTypographyComponent, UiIconComponent],
  template: `
    <div class="min-h-screen bg-background text-foreground transition-colors duration-300">
      <!-- Public Header -->
      <header
        class="border-b border-border sticky top-0 bg-background/80 backdrop-blur z-50 transition-colors duration-200"
      >
        <div class="container mx-auto px-4 h-16 flex items-center justify-between">
          <div class="flex items-center gap-2 font-bold text-xl text-primary-600">
            <ui-icon name="book-open" class="text-primary-600" />
            <span>VideoPlatform</span>
          </div>

          <div class="flex items-center gap-2 sm:gap-4">
            <!-- Theme Toggle -->
            <button
              (click)="themeService.toggleTheme()"
              class="p-2 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              [title]="
                themeService.theme() === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'
              "
            >
              <ui-icon [name]="themeService.theme() === 'dark' ? 'sun' : 'moon'" [size]="20" />
            </button>

            <!-- Desktop Auth Links -->
            <div class="hidden sm:flex items-center gap-4">
              <a
                routerLink="/login"
                class="text-sm font-medium text-muted-foreground hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >Sign In</a
              >
              <ui-button routerLink="/login" size="sm">Get Started</ui-button>
            </div>

            <!-- Mobile Auth Link (Icon or Small Button) -->
            <a
              routerLink="/login"
              class="sm:hidden text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              Log In
            </a>
          </div>
        </div>
      </header>

      <!-- Hero Section -->
      <section class="py-12 md:py-32 px-4 transition-all duration-300">
        <div class="container mx-auto max-w-4xl text-center space-y-6 md:space-y-8">
          <ui-typography
            variant="h1"
            class="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground"
          >
            Master Photography <br />
            <span class="text-primary-600">The Modern Way</span>
          </ui-typography>

          <p
            class="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed px-4"
          >
            Join thousands of students learning from the best creators in the world. Unlimited
            access to premium video courses.
          </p>

          <div
            class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 px-8 sm:px-0"
          >
            <ui-button size="lg" routerLink="/login" class="w-full sm:w-auto"
              >Start Learning Now</ui-button
            >
            <ui-button size="lg" variant="outline" routerLink="/login" class="w-full sm:w-auto"
              >View Features</ui-button
            >
          </div>
        </div>
      </section>

      <!-- Features Grid -->
      <section class="py-16 md:py-20 bg-surface-dim transition-colors duration-200">
        <div class="container mx-auto px-4">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <!-- Feature 1 -->
            <div
              class="bg-surface p-8 rounded-2xl shadow-sm border border-border transition-colors duration-200"
            >
              <div
                class="w-12 h-12 bg-primary-50 dark:bg-primary-900/20 rounded-lg flex items-center justify-center text-primary-600 mb-4"
              >
                <ui-icon name="user" [size]="24" />
              </div>
              <h3 class="font-bold text-xl mb-2 text-foreground">Expert Instructors</h3>
              <p class="text-muted-foreground">
                Learn from industry leaders and recognized professionals.
              </p>
            </div>

            <!-- Feature 2 -->
            <div
              class="bg-surface p-8 rounded-2xl shadow-sm border border-border transition-colors duration-200"
            >
              <div
                class="w-12 h-12 bg-primary-50 dark:bg-primary-900/20 rounded-lg flex items-center justify-center text-primary-600 mb-4"
              >
                <ui-icon name="book-open" [size]="24" />
              </div>
              <h3 class="font-bold text-xl mb-2 text-foreground">Structured Learning</h3>
              <p class="text-muted-foreground">
                Follow carefully designed paths to master new skills effectively.
              </p>
            </div>

            <!-- Feature 3 -->
            <div
              class="bg-surface p-8 rounded-2xl shadow-sm border border-border transition-colors duration-200"
            >
              <div
                class="w-12 h-12 bg-primary-50 dark:bg-primary-900/20 rounded-lg flex items-center justify-center text-primary-600 mb-4"
              >
                <ui-icon name="search" [size]="24" />
              </div>
              <h3 class="font-bold text-xl mb-2 text-foreground">High Quality Video</h3>
              <p class="text-muted-foreground">Stream in 4K resolution with crystal clear audio.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="py-8 border-t border-border transition-colors duration-200">
        <div class="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2024 VideoPlatform. All rights reserved.
        </div>
      </footer>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingPageComponent {
  themeService = inject(ThemeService);
}
