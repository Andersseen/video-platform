import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-sidebar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside
      class="flex flex-col h-full border-r border-surface-200 bg-surface dark:border-surface-800 dark:bg-surface-950 transition-colors duration-200"
      [class.w-64]="!collapsed()"
      [class.w-20]="collapsed()"
    >
      <!-- Header / Logo Area -->
      <div
        class="h-16 flex items-center px-6 border-b border-surface-200 dark:border-surface-800 shrink-0"
      >
        <ng-content select="[header]"></ng-content>
      </div>

      <!-- Scrollable Content -->
      <div class="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        <ng-content></ng-content>
      </div>

      <!-- Footer -->
      <div class="p-4 border-t border-surface-200 dark:border-surface-800 shrink-0">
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
        'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ' +
        (active()
          ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/50 dark:text-primary-400'
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50')
      "
    >
      <ng-content select="[icon]"></ng-content>
      <span [class.hidden]="collapsed()">
        <ng-content></ng-content>
      </span>
    </a>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiSidebarItemComponent {
  active = input<boolean>(false);
  collapsed = input<boolean>(false);
  // RouterLink logic could be integrated or handled by usage wrapping
}
