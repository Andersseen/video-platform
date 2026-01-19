import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header
      class="h-16 flex items-center justify-between px-4 md:px-8 border-b border-surface-200 bg-surface dark:border-surface-800 dark:bg-surface-950 sticky top-0 z-40 transition-colors duration-200"
    >
      <!-- Brand / Left -->
      <div class="flex items-center gap-4">
        <ng-content select="[brand]"></ng-content>
      </div>

      <!-- Center (hidden on mobile usually, or flexible) -->
      <div class="flex-1 flex justify-center">
        <ng-content select="[center]"></ng-content>
      </div>

      <!-- Actions / Right -->
      <div class="flex items-center gap-4">
        <ng-content select="[actions]"></ng-content>
      </div>
    </header>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiNavbarComponent {}
