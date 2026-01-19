import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UiTypographyComponent } from '../../ui/ui-typography/ui-typography.component';
import { CourseCardComponent } from '../../components/course-card/course-card.component';
import { CourseService } from '../../core/services/course.service';

@Component({
  selector: 'app-my-courses-page',
  imports: [CommonModule, RouterLink, UiTypographyComponent, CourseCardComponent],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col gap-2">
        <ui-typography variant="h1">My Courses</ui-typography>
        <p class="text-slate-500 dark:text-slate-400">Continue learning from where you left off.</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <!-- MOCK Enrolled Data (Just showing all for demo) -->
        @for (course of courses(); track course.id) {
          <a [routerLink]="['/course', course.id]" class="block h-full">
            <app-course-card [course]="course"></app-course-card>
          </a>
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyCoursesPageComponent {
  private courseService = inject(CourseService);
  // In reality, filter by enrolled
  courses = this.courseService.getCourses();
}
