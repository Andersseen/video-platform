import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'ui-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="flex flex-col gap-1.5 w-full">
      <label *ngIf="label()" class="text-sm font-medium text-slate-700 dark:text-slate-300">
        {{ label() }}
      </label>

      <input
        [type]="type()"
        [placeholder]="placeholder()"
        [attr.aria-invalid]="!!error()"
        [disabled]="disabled()"
        [(ngModel)]="value"
        class="flex h-10 w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-50"
        [class.border-red-500]="!!error()"
        [class.focus:ring-red-500]="!!error()"
      />

      <span *ngIf="error()" class="text-xs text-red-500">
        {{ error() }}
      </span>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiInputComponent {
  label = input<string>('');
  placeholder = input<string>('');
  type = input<string>('text');
  error = input<string>('');
  disabled = input<boolean>(false);

  // Using model() for two-way binding signal
  value = model<string>('');
}
