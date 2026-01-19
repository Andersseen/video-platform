import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseService, Course } from '../../core/services/course.service';
import { UiButtonComponent } from '../../ui/ui-button/ui-button.component';
import { UiCardComponent } from '../../ui/ui-card/ui-card.component';
import { UiTypographyComponent } from '../../ui/ui-typography/ui-typography.component';
import { UiInputComponent } from '../../ui/ui-input/ui-input.component';
import { VideoBucketComponent } from './video-bucket.component';

type AdminView = 'courses' | 'bucket';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    UiButtonComponent,
    UiCardComponent,
    UiTypographyComponent,
    UiInputComponent,
    VideoBucketComponent,
  ],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <ui-typography variant="h2">Admin Dashboard</ui-typography>
        <div class="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          <button
            (click)="view.set('courses')"
            class="px-4 py-1.5 text-sm font-medium rounded-md transition-colors"
            [class.bg-white]="view() === 'courses'"
            [class.text-primary-600]="view() === 'courses'"
            [class.shadow-sm]="view() === 'courses'"
            [class.dark:bg-slate-700]="view() === 'courses'"
            [class.dark:text-primary-400]="view() === 'courses'"
            [class.text-slate-500]="view() !== 'courses'"
          >
            Courses
          </button>
          <button
            (click)="view.set('bucket')"
            class="px-4 py-1.5 text-sm font-medium rounded-md transition-colors"
            [class.bg-white]="view() === 'bucket'"
            [class.text-primary-600]="view() === 'bucket'"
            [class.shadow-sm]="view() === 'bucket'"
            [class.dark:bg-slate-700]="view() === 'bucket'"
            [class.dark:text-primary-400]="view() === 'bucket'"
            [class.text-slate-500]="view() !== 'bucket'"
          >
            Video Bucket
          </button>
        </div>
      </div>

      @if (view() === 'bucket') {
        <app-video-bucket />
      } @else {
        <div class="grid gap-6">
          @for (course of courseService.getCourses()(); track course.id) {
            <ui-card class="p-6 flex flex-col gap-4">
              <!-- Read Mode -->
              @if (editingCourse()?.id !== course.id) {
                <div class="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div class="flex gap-4">
                    <img
                      [src]="course.coverImage"
                      alt="Course Cover"
                      class="w-24 h-24 object-cover rounded-md bg-slate-200"
                    />
                    <div>
                      <ui-typography variant="h3">{{ course.title }}</ui-typography>
                      <ui-typography variant="body" class="text-slate-500 mt-1 line-clamp-2">
                        {{ course.description }}
                      </ui-typography>
                      <div class="flex items-center gap-2 mt-2">
                        <span
                          class="px-2 py-0.5 rounded text-xs font-medium"
                          [class.bg-green-100]="course.status === 'published'"
                          [class.text-green-700]="course.status === 'published'"
                          [class.bg-yellow-100]="course.status === 'draft'"
                          [class.text-yellow-700]="course.status === 'draft'"
                        >
                          {{ course.status | titlecase }}
                        </span>
                        <span class="text-sm text-slate-400">
                          {{ course.price | currency }}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div class="flex gap-2 shrink-0">
                    <ui-button variant="outline" (click)="startEdit(course)"> Edit </ui-button>
                    <ui-button variant="dangerous" (click)="delete(course.id)"> Delete </ui-button>
                  </div>
                </div>
              } @else {
                <!-- Edit Mode -->
                <div
                  class="flex flex-col gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800"
                >
                  <ui-typography variant="h3">Edit Course</ui-typography>

                  <ui-input
                    label="Title"
                    [(value)]="editForm.title"
                    placeholder="Course Title"
                  ></ui-input>

                  <div class="flex flex-col gap-1.5 w-full">
                    <label class="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Description
                    </label>
                    <textarea
                      [(ngModel)]="editForm.description"
                      class="flex min-h-[80px] w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:border-slate-700 dark:text-slate-50"
                      placeholder="Course Description"
                    ></textarea>
                  </div>

                  <div class="flex flex-col gap-1.5 w-full">
                    <label class="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Status
                    </label>
                    <select
                      [(ngModel)]="editForm.status"
                      class="flex h-10 w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-slate-700 dark:text-slate-50"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  <div class="flex justify-end gap-2 mt-2">
                    <ui-button variant="secondary" (click)="cancelEdit()">Cancel</ui-button>
                    <ui-button (click)="saveEdit()">Save Changes</ui-button>
                  </div>
                </div>
              }
            </ui-card>
          } @empty {
            <div class="text-center py-12 text-slate-500">No courses found.</div>
          }
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminDashboardComponent {
  courseService = inject(CourseService);
  editingCourse = signal<Course | null>(null);
  view = signal<AdminView>('courses');

  editForm = {
    title: '',
    description: '',
    status: 'draft' as 'published' | 'draft',
  };

  startEdit(course: Course) {
    this.editingCourse.set(course);
    this.editForm = {
      title: course.title,
      description: course.description,
      status: course.status,
    };
  }

  cancelEdit() {
    this.editingCourse.set(null);
  }

  saveEdit() {
    const current = this.editingCourse();
    if (current) {
      this.courseService.updateCourse({
        ...current,
        ...this.editForm,
      });
      this.editingCourse.set(null);
    }
  }

  delete(id: string) {
    if (confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
      this.courseService.deleteCourse(id);
    }
  }
}
