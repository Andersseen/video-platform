import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiAvatarComponent } from '../../atoms/ui-avatar/ui-avatar.component';

@Component({
  selector: 'ui-user-dropdown',
  imports: [CommonModule, UiAvatarComponent],
  template: `
    <div class="relative inline-block text-left">
      <button
        type="button"
        class="flex items-center gap-2 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        (click)="toggle()"
      >
        <ui-avatar
          [src]="userImage()"
          [alt]="userName()"
          [placeholder]="userName()"
          size="sm"
        ></ui-avatar>
        <span class="hidden md:block text-sm font-medium text-slate-700 dark:text-slate-200">{{
          userName()
        }}</span>
      </button>

      @if (isOpen()) {
        <div
          class="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:bg-slate-800 dark:ring-slate-700"
        >
          <div class="px-4 py-2 text-xs text-slate-500 dark:text-slate-400">
            Signed in as <br />
            <strong class="text-slate-900 dark:text-slate-200 truncate block">{{
              userEmail()
            }}</strong>
          </div>
          <div class="border-t border-slate-100 dark:border-slate-700"></div>
          <a
            href="#"
            class="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
            >Profile</a
          >
          <a
            href="#"
            class="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
            >Settings</a
          >
          <div class="border-t border-slate-100 dark:border-slate-700"></div>
          <button
            type="button"
            class="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-slate-100 dark:text-red-400 dark:hover:bg-slate-700"
            (click)="onSignOut()"
          >
            Sign out
          </button>
        </div>

        <!-- Backdrop to close -->
        <div (click)="close()" class="fixed inset-0 z-0 cursor-default"></div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiUserDropdownComponent {
  userImage = input<string | null>(null);
  userName = input<string>('User');
  userEmail = input<string>('');

  isOpen = signal(false);

  toggle() {
    this.isOpen.update((v) => !v);
  }

  close() {
    this.isOpen.set(false);
  }

  onSignOut() {
    console.log('Sign out clicked');
    // Implement output or service call
    this.close();
  }
}
