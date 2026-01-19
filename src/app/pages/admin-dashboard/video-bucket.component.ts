import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiCardComponent } from '../../ui/ui-card/ui-card.component';
import { UiButtonComponent } from '../../ui/ui-button/ui-button.component';
import { UiTypographyComponent } from '../../ui/ui-typography/ui-typography.component';

interface BucketFile {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadedAt: Date;
}

@Component({
  selector: 'app-video-bucket',
  standalone: true,
  imports: [CommonModule, UiCardComponent, UiButtonComponent, UiTypographyComponent],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <ui-typography variant="h3">Video Bucket (R2 Mock)</ui-typography>
        <ui-button (click)="upload()">Upload Video</ui-button>
      </div>

      <ui-card class="overflow-hidden p-0">
        <div
          class="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20"
        >
          <div
            class="grid grid-cols-12 gap-4 text-xs font-semibold text-slate-500 uppercase tracking-wider"
          >
            <div class="col-span-5">File Name</div>
            <div class="col-span-2">Size</div>
            <div class="col-span-3">Uploaded</div>
            <div class="col-span-2 text-right">Actions</div>
          </div>
        </div>
        <div class="divide-y divide-slate-100 dark:divide-slate-800">
          @for (file of files(); track file.id) {
            <div
              class="grid grid-cols-12 gap-4 p-4 items-center hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div class="col-span-5 flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="text-primary-500"
                >
                  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                  <path d="m10 13-2 2 2 2" />
                  <path d="m14 17 2-2-2-2" />
                </svg>
                <span class="text-sm font-medium text-slate-700 dark:text-slate-200">{{
                  file.name
                }}</span>
              </div>
              <div class="col-span-2 text-sm text-slate-500">{{ file.size }}</div>
              <div class="col-span-3 text-sm text-slate-500">
                {{ file.uploadedAt | date: 'medium' }}
              </div>
              <div class="col-span-2 flex justify-end">
                <ui-button variant="dangerous" size="sm" (click)="deleteFile(file.id)"
                  >Delete</ui-button
                >
              </div>
            </div>
          } @empty {
            <div class="p-8 text-center text-slate-500">No files found in bucket.</div>
          }
        </div>
      </ui-card>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideoBucketComponent {
  files = signal<BucketFile[]>([
    {
      id: '1',
      name: 'intro_course_v1.mp4',
      size: '128 MB',
      type: 'video/mp4',
      uploadedAt: new Date(),
    },
    {
      id: '2',
      name: 'lighting_setup_raw.mov',
      size: '2.4 GB',
      type: 'video/quicktime',
      uploadedAt: new Date(Date.now() - 86400000),
    },
    {
      id: '3',
      name: 'promo_reel_final.mp4',
      size: '45 MB',
      type: 'video/mp4',
      uploadedAt: new Date(Date.now() - 172800000),
    },
  ]);

  upload() {
    alert('Mock Upload: In a real app, this would open a file picker and upload to R2.');
    const newFile: BucketFile = {
      id: Math.random().toString(36).substr(2, 9),
      name: `new_upload_${Math.floor(Math.random() * 100)}.mp4`,
      size: '15 MB',
      type: 'video/mp4',
      uploadedAt: new Date(),
    };
    this.files.update((f) => [newFile, ...f]);
  }

  deleteFile(id: string) {
    if (confirm('Permanently delete this file from the bucket?')) {
      this.files.update((f) => f.filter((x) => x.id !== id));
    }
  }
}
