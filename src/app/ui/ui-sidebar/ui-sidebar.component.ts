import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-sidebar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside
      class="flex flex-col h-full border-r border-border bg-surface transition-all duration-300 ease-in-out"
      [class.w-72]="!collapsed()"
      [class.w-20]="collapsed()"
    >
      <!-- Header / Logo Area -->
      <div
        class="h-16 flex items-center px-6 border-b border-border shrink-0 overflow-hidden whitespace-nowrap"
      >
        <ng-content select="[header]"></ng-content>
      </div>

      <!-- Scrollable Content -->
      <div class="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        <ng-content></ng-content>
      </div>

      <!-- Footer -->
      <div class="p-4 border-t border-border shrink-0 overflow-hidden whitespace-nowrap">
        <ng-content select="[footer]"></ng-content>
      </div>
    </aside>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiSidebarComponent {
  collapsed = input<boolean>(false);
}

@Component({
  selector: 'ui-sidebar-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <a
      [class]="
        'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ' +
        (active()
          ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300'
          : 'text-muted-foreground hover:bg-muted hover:text-foreground')
      "
    >
      <div class="shrink-0 flex items-center justify-center w-6 h-6">
        <ng-content select="[icon]"></ng-content>
      </div>
      <span
        class="transition-opacity duration-200"
        [class.opacity-0]="collapsed()"
        [class.w-0]="collapsed()"
        [class.hidden]="collapsed()"
      >
        <ng-content></ng-content>
      </span>
    </a>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiSidebarItemComponent {
  active = input<boolean>(false);
  collapsed = input<boolean>(false);
}
