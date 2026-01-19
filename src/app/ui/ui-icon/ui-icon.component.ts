import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ICONS, IconName } from './icons';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'ui-icon',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      [class]="class()"
      [innerHTML]="svgContent()"
    ></svg>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiIconComponent {
  name = input.required<IconName>();
  size = input<number | string>(24);
  class = input<string>('');

  constructor(private sanitizer: DomSanitizer) {}

  svgContent = computed(() => {
    const iconName = this.name();
    const svgString = ICONS[iconName] || '';
    return this.sanitizer.bypassSecurityTrustHtml(svgString);
  });
}
