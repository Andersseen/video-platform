import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../core/services/course.service';
import { UiTypographyComponent } from '../../ui/atoms/ui-typography/ui-typography.component';
import { UiCourseCardComponent } from '../../ui/molecules/ui-course-card/ui-course-card.component';

@Component({
  selector: 'app-home-page',
  imports: [CommonModule, RouterLink, UiTypographyComponent, UiCourseCardComponent],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col gap-2">
        <ui-typography variant="h1">Dashboard</ui-typography>
        <p class="text-slate-500 dark:text-slate-400">
          Welcome back! Here is your activity overview.
        </p>
      </div>

      <!-- Stats / Overview Widgets -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          class="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm"
        >
          <p class="text-sm font-medium text-slate-500 mb-2">Hours Learned</p>
          <p class="text-3xl font-bold text-slate-900 dark:text-white">12.5h</p>
        </div>
        <div
          class="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm"
        >
          <p class="text-sm font-medium text-slate-500 mb-2">Courses Completed</p>
          <p class="text-3xl font-bold text-slate-900 dark:text-white">2</p>
        </div>
        <div
          class="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm"
        >
          <p class="text-sm font-medium text-slate-500 mb-2">Certificates</p>
          <p class="text-3xl font-bold text-slate-900 dark:text-white">1</p>
        </div>
      </div>

      <div class="space-y-4">
        <ui-typography variant="h3">Continue Learning</ui-typography>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          @for (course of courses().slice(0, 2); track course.id) {
            <a [routerLink]="['/app/course', course.id]" class="block h-full">
              <ui-course-card
                [title]="course.title"
                [description]="course.description"
                [coverImage]="course.coverImage"
                [price]="course.price"
                [status]="course.status"
              ></ui-course-card>
            </a>
          }
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  private courseService = inject(CourseService);
  courses = this.courseService.getCourses();
}
