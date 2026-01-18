import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UiButtonComponent } from '../../ui/atoms/ui-button/ui-button.component';
import { UiTypographyComponent } from '../../ui/atoms/ui-typography/ui-typography.component';

@Component({
  selector: 'app-landing-page',
  imports: [CommonModule, RouterLink, UiButtonComponent, UiTypographyComponent],
  template: `
    <div class="min-h-screen bg-white dark:bg-slate-950">
      <!-- Public Header -->
      <header
        class="border-b border-slate-100 dark:border-slate-900 sticky top-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur z-50"
      >
        <div class="container mx-auto px-4 h-16 flex items-center justify-between">
          <div class="flex items-center gap-2 font-bold text-xl text-primary-600">
            <span>VideoPlatform</span>
          </div>
          <div class="flex items-center gap-4">
            <a
              routerLink="/login"
              class="text-sm font-medium text-slate-600 hover:text-primary-600 dark:text-slate-400"
              >Sign In</a
            >
            <ui-button routerLink="/login" size="sm">Get Started</ui-button>
          </div>
        </div>
      </header>

      <!-- Hero Section -->
      <section class="py-20 md:py-32 px-4">
        <div class="container mx-auto max-w-4xl text-center space-y-8">
          <ui-typography
            variant="h1"
            class="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white"
          >
            Master Photography <br />
            <span class="text-primary-600">The Modern Way</span>
          </ui-typography>

          <p class="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Join thousands of students learning from the best creators in the world. Unlimited
            access to premium video courses.
          </p>

          <div class="flex items-center justify-center gap-4 pt-4">
            <ui-button size="lg" routerLink="/login">Start Learning Now</ui-button>
            <ui-button size="lg" variant="outline" routerLink="/login">View Features</ui-button>
          </div>
        </div>
      </section>

      <!-- Features Grid -->
      <section class="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div class="container mx-auto px-4">
          <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div
              class="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800"
            >
              <div
                class="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 mb-4"
              >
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
                  <polygon
                    points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                  />
                </svg>
              </div>
              <h3 class="font-bold text-xl mb-2 text-slate-900 dark:text-white">
                Expert Instructors
              </h3>
              <p class="text-slate-500 dark:text-slate-400">
                Learn from industry leaders and recognized professionals.
              </p>
            </div>
            <div
              class="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800"
            >
              <div
                class="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 mb-4"
              >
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
                  <path
                    d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
                  />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
              <h3 class="font-bold text-xl mb-2 text-slate-900 dark:text-white">
                Structured Learning
              </h3>
              <p class="text-slate-500 dark:text-slate-400">
                Follow carefully designed paths to master new skills effectively.
              </p>
            </div>
            <div
              class="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800"
            >
              <div
                class="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 mb-4"
              >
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
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <h3 class="font-bold text-xl mb-2 text-slate-900 dark:text-white">
                High Quality Video
              </h3>
              <p class="text-slate-500 dark:text-slate-400">
                Stream in 4K resolution with crystal clear audio.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="py-8 border-t border-slate-100 dark:border-slate-900">
        <div class="container mx-auto px-4 text-center text-sm text-slate-500">
          © 2024 VideoPlatform. All rights reserved.
        </div>
      </footer>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingPageComponent {}
