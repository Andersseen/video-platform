import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type BadgeVariant = 'neutral' | 'success' | 'warning' | 'error' | 'brand';

@Component({
  selector: 'ui-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span [class]="classes()">
      <ng-content></ng-content>
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiBadgeComponent {
  variant = input<BadgeVariant>('neutral');
  class = input<string>('');

  classes = computed(() => {
    const baseClasses = 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold';
    const variants = {
      neutral: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300',
      success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
      warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
      error: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
      brand: 'bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400',
    };

    return `${baseClasses} ${variants[this.variant()]} ${this.class()}`;
  });
}
