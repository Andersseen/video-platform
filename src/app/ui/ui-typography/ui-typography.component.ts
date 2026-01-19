import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type TypographyVariant = 'h1' | 'h2' | 'h3' | 'body' | 'caption';

@Component({
  selector: 'ui-typography',
  imports: [CommonModule],
  template: `
    @switch (variant()) {
      @case ('h1') {
        <h1 [class]="classes()"><ng-content></ng-content></h1>
      }
      @case ('h2') {
        <h2 [class]="classes()"><ng-content></ng-content></h2>
      }
      @case ('h3') {
        <h3 [class]="classes()"><ng-content></ng-content></h3>
      }
      @case ('body') {
        <p [class]="classes()"><ng-content></ng-content></p>
      }
      @case ('caption') {
        <span [class]="classes()"><ng-content></ng-content></span>
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiTypographyComponent {
  variant = input<TypographyVariant>('body');
  class = input<string>('');

  classes = computed(() => {
    const baseClasses = 'text-slate-900 dark:text-slate-50';
    const variantClasses = {
      h1: 'text-4xl font-bold tracking-tight',
      h2: 'text-3xl font-semibold tracking-tight',
      h3: 'text-2xl font-semibold',
      body: 'text-base',
      caption: 'text-sm text-slate-500',
    };

    return `${baseClasses} ${variantClasses[this.variant()]} ${this.class()}`;
  });
}
