import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CourseService } from '../../core/services/course.service';
import { UiTypographyComponent } from '../../ui/atoms/ui-typography/ui-typography.component';
import { UiBadgeComponent } from '../../ui/atoms/ui-badge/ui-badge.component';

@Component({
  selector: 'app-course-player-page',
  standalone: true,
  imports: [CommonModule, UiTypographyComponent, UiBadgeComponent],
  template: `
    <div class="max-w-5xl mx-auto">
      <ng-container *ngIf="course(); else notFound">
        <!-- Video Player Section -->
        <div
          class="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl mb-8 relative group"
        >
          <!-- Placeholder Video -->
          <video class="w-full h-full object-cover" controls poster="{{ course()?.coverImage }}">
            <source
              src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>

        <!-- Details -->
        <div class="space-y-6">
          <div class="flex items-start justify-between gap-4">
            <div>
              <ui-badge variant="brand" class="mb-2">Module 1: Introduction</ui-badge>
              <ui-typography variant="h1" class="mb-2">{{ course()?.title }}</ui-typography>
              <div class="flex items-center gap-2 text-slate-500 text-sm">
                <span>By {{ course()?.author?.name }}</span>
                <span>•</span>
                <span>Duration: 1h 20m</span>
              </div>
            </div>
            <div>
              <!-- Action / Buy button if not owned could go here -->
            </div>
          </div>

          <div class="prose dark:prose-invert max-w-none">
            <ui-typography variant="h3">About this Course</ui-typography>
            <p class="text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
              {{ course()?.description }}
            </p>
          </div>
        </div>
      </ng-container>

      <ng-template #notFound>
        <div class="text-center py-20">
          <ui-typography variant="h2">Course Not Found</ui-typography>
          <p class="text-slate-500 mt-2">The course you are looking for does not exist.</p>
        </div>
      </ng-template>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CoursePlayerPageComponent {
  private route = inject(ActivatedRoute);
  private courseService = inject(CourseService);

  courseId = signal<string | null>(null);

  course = computed(() => {
    const id = this.courseId();
    return id ? this.courseService.getCourse(id) : null;
  });

  constructor() {
    this.route.paramMap.subscribe((params) => {
      this.courseId.set(params.get('id'));
    });
  }
}
