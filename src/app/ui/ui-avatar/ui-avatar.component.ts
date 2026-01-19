import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-avatar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="containerClasses()">
      <img
        *ngIf="src(); else fallback"
        [src]="src()"
        [alt]="alt()"
        class="h-full w-full object-cover"
      />
      <ng-template #fallback>
        <div
          class="flex h-full w-full items-center justify-center bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400 font-medium"
        >
          {{ initials() }}
        </div>
      </ng-template>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiAvatarComponent {
  src = input<string | null>(null);
  alt = input<string>('');
  placeholder = input<string>(''); // For initials
  size = input<'sm' | 'md' | 'lg'>('md');

  initials = computed(() => {
    const name = this.placeholder() || this.alt() || '?';
    return name.slice(0, 2).toUpperCase();
  });

  containerClasses = computed(() => {
    const baseClasses = 'relative flex shrink-0 overflow-hidden rounded-full';
    const sizes = {
      sm: 'h-8 w-8 text-xs',
      md: 'h-10 w-10 text-sm',
      lg: 'h-14 w-14 text-base',
    };
    return `${baseClasses} ${sizes[this.size()]}`;
  });
}
