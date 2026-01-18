import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiTypographyComponent } from '../../ui/atoms/ui-typography/ui-typography.component';
import { UiCardComponent } from '../../ui/atoms/ui-card/ui-card.component';
import { UiInputComponent } from '../../ui/atoms/ui-input/ui-input.component';
import { UiButtonComponent } from '../../ui/atoms/ui-button/ui-button.component';

@Component({
  selector: 'app-settings-page',
  imports: [
    CommonModule,
    UiTypographyComponent,
    UiCardComponent,
    UiInputComponent,
    UiButtonComponent,
  ],
  template: `
    <div class="max-w-2xl">
      <ui-typography variant="h1" class="mb-8">Settings</ui-typography>

      <section class="space-y-6">
        <ui-card>
          <ui-typography variant="h3" class="mb-4">Profile Information</ui-typography>

          <div class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ui-input label="First Name" [(value)]="firstName"></ui-input>
              <ui-input label="Last Name" [(value)]="lastName"></ui-input>
            </div>
            <ui-input
              label="Email Address"
              type="email"
              [(value)]="email"
              [disabled]="true"
            ></ui-input>
          </div>

          <div class="mt-6 flex justify-end">
            <ui-button>Save Changes</ui-button>
          </div>
        </ui-card>

        <ui-card>
          <ui-typography variant="h3" class="mb-4">Preferences</ui-typography>
          <div class="flex items-center justify-between py-2">
            <span class="text-sm font-medium text-slate-700 dark:text-slate-300"
              >Email Notifications</span
            >
            <ui-button variant="outline" size="sm">Enabled</ui-button>
          </div>
        </ui-card>
      </section>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsPageComponent {
  firstName = signal('Test');
  lastName = signal('User');
  email = signal('test@example.com');
}
