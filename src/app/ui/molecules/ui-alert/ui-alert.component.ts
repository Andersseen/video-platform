import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export type AlertType = 'info' | 'success' | 'error';

@Component({
  selector: 'ui-alert',
  imports: [CommonModule],
  template: `
    @if (isVisible()) {
      <div role="alert" [class]="classes()">
        <div class="flex-1">
          @if (title()) {
            <h5 class="mb-1 font-medium leading-none tracking-tight">{{ title() }}</h5>
          }
          <div class="text-sm [&_p]:leading-relaxed">
            <ng-content></ng-content>
          </div>
        </div>
        @if (dismissible()) {
          <button
            (click)="dismiss()"
            class="ml-4 -mt-1 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
          >
            <span class="sr-only">Dismiss</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        }
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiAlertComponent {
  type = input<AlertType>('info');
  title = input<string>('');
  dismissible = input<boolean>(false);

  isVisible = signal(true);

  classes = computed(() => {
    const baseClasses = 'relative w-full rounded-lg border p-4 flex items-start';
    const variants = {
      info: 'bg-slate-50 text-slate-900 border-slate-200 dark:bg-slate-900 dark:text-slate-50 dark:border-slate-800',
      success:
        'bg-green-50 text-green-900 border-green-200 dark:bg-green-900/10 dark:text-green-200 dark:border-green-900',
      error:
        'bg-red-50 text-red-900 border-red-200 dark:bg-red-900/10 dark:text-red-200 dark:border-red-900',
    };
    return `${baseClasses} ${variants[this.type()]}`;
  });

  dismiss() {
    this.isVisible.set(false);
  }
}
