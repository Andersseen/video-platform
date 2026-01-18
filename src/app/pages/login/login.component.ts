import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UiCardComponent } from '../../ui/atoms/ui-card/ui-card.component';
import { UiTypographyComponent } from '../../ui/atoms/ui-typography/ui-typography.component';
import { UiInputComponent } from '../../ui/atoms/ui-input/ui-input.component';
import { UiButtonComponent } from '../../ui/atoms/ui-button/ui-button.component';
import { UiAlertComponent } from '../../ui/molecules/ui-alert/ui-alert.component';
import { AuthStore } from '../../core/auth/auth.store';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    CommonModule,
    UiCardComponent,
    UiTypographyComponent,
    UiInputComponent,
    UiButtonComponent,
    UiAlertComponent,
  ],
  template: `
    <div class="flex min-h-[80vh] items-center justify-center">
      <div class="w-full max-w-md p-4">
        <ui-card class="bg-white dark:bg-slate-900 border-none shadow-xl">
          <div class="mb-6 text-center">
            <ui-typography variant="h2" class="mb-2">Welcome Back</ui-typography>
            <p class="text-slate-500 text-sm">Sign in to your account to continue</p>
          </div>

          <form (submit)="onSubmit($event)" class="space-y-4">
            <ui-alert *ngIf="auth.error()" type="error">
              {{ auth.error() }}
            </ui-alert>

            <ui-input
              label="Email"
              type="email"
              placeholder="name@example.com"
              [(value)]="email"
            ></ui-input>

            <ui-input
              label="Password"
              type="password"
              placeholder="••••••••"
              [(value)]="password"
            ></ui-input>

            <ui-button type="submit" class="w-full" [loading]="auth.loading()"> Sign In </ui-button>
          </form>

          <div class="mt-4 text-center text-xs text-slate-400">
            <p>Test User: <strong>test@example.com</strong></p>
            <p>Password: <strong>password</strong></p>
          </div>
        </ui-card>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {
  email = signal('test@example.com');
  password = signal('password');

  constructor(
    public auth: AuthStore,
    private router: Router,
  ) {}

  async onSubmit(e: Event) {
    e.preventDefault();
    await this.auth.signIn(this.email(), this.password());

    if (this.auth.isAuthenticated()) {
      this.router.navigate(['/']);
    }
  }
}
