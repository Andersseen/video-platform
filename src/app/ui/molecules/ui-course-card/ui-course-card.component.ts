import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiCardComponent } from '../../atoms/ui-card/ui-card.component';
import { UiButtonComponent } from '../../atoms/ui-button/ui-button.component';
import { UiBadgeComponent } from '../../atoms/ui-badge/ui-badge.component';

@Component({
  selector: 'ui-course-card',
  standalone: true,
  imports: [CommonModule, UiCardComponent, UiButtonComponent, UiBadgeComponent],
  template: `
    <ui-card class="h-full flex flex-col p-0 overflow-hidden hover:shadow-md transition-shadow">
      <!-- Cover Image -->
      <div class="relative h-48 w-full bg-slate-200">
        <img
          *ngIf="coverImage()"
          [src]="coverImage()"
          alt="Course cover"
          class="h-full w-full object-cover"
        />
        <div class="absolute top-2 right-2">
          <ui-badge *ngIf="status()" [variant]="statusVariant()">{{ status() }}</ui-badge>
        </div>
      </div>

      <!-- Content -->
      <div class="flex flex-col flex-1 p-5">
        <h3 class="text-lg font-bold text-slate-900 dark:text-slate-50 mb-2 line-clamp-2">
          {{ title() }}
        </h3>
        <p class="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2 flex-1">
          {{ description() }}
        </p>

        <!-- Footer -->
        <div
          class="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-slate-700"
        >
          <div class="flex flex-col">
            <span class="text-xs text-slate-400">Price</span>
            <span class="font-semibold text-slate-900 dark:text-slate-50">{{
              priceFormatted()
            }}</span>
          </div>
          <ui-button size="sm" variant="secondary">View Course</ui-button>
        </div>
      </div>
    </ui-card>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiCourseCardComponent {
  title = input.required<string>();
  description = input<string>('');
  coverImage = input<string | null>(null);
  price = input<number>(0);
  currency = input<string>('USD');
  status = input<string | null>(null);

  priceFormatted = computed(() => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: this.currency(),
    }).format(this.price());
  });

  statusVariant = computed(() => {
    const s = this.status()?.toLowerCase();
    if (s === 'published') return 'success';
    if (s === 'draft') return 'warning';
    return 'neutral';
  });
}
