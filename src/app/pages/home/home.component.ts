import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../core/services/course.service';
import { UiTypographyComponent } from '../../ui/atoms/ui-typography/ui-typography.component';
import { UiCourseCardComponent } from '../../ui/molecules/ui-course-card/ui-course-card.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink, UiTypographyComponent, UiCourseCardComponent],
  template: `
    <div class="space-y-8">
      <div class="flex flex-col gap-2">
        <ui-typography variant="h1">Featured Courses</ui-typography>
        <p class="text-slate-500 dark:text-slate-400">
          Explore our curated collection of photography masterclasses.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <ng-container *ngFor="let course of courses()">
          <a [routerLink]="['/course', course.id]" class="block h-full">
            <ui-course-card
              [title]="course.title"
              [description]="course.description"
              [coverImage]="course.coverImage"
              [price]="course.price"
              [status]="course.status"
            ></ui-course-card>
          </a>
        </ng-container>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  private courseService = inject(CourseService);
  courses = this.courseService.getCourses();
}
