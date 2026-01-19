import { Injectable, signal } from '@angular/core';

export interface Course {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  price: number;
  status: 'published' | 'draft';
  author: {
    name: string;
    avatar: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  // Mock Data
  private courses = signal<Course[]>([
    {
      id: '1',
      title: 'Mastering Lighting',
      description:
        'Learn how to control light in any environment. From natural light to studio strobes, we cover it all.',
      coverImage:
        'https://images.unsplash.com/photo-1554048612-387768052bf7?auto=format&fit=crop&q=80&w=1000',
      price: 199,
      status: 'published',
      author: { name: 'Alice Photographer', avatar: '' },
    },
    {
      id: '2',
      title: 'Portrait Photography Essentials',
      description: 'Capture stunning portraits with simple techniques. Perfect for beginners.',
      coverImage:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000',
      price: 149,
      status: 'published',
      author: { name: 'Alice Photographer', avatar: '' },
    },
    {
      id: '3',
      title: 'Advanced Post-Processing',
      description:
        'Deep dive into Photoshop and Lightroom workflows for high-end beauty retouching.',
      coverImage:
        'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1000',
      price: 299,
      status: 'published',
      author: { name: 'Alice Photographer', avatar: '' },
    },
    {
      id: '4',
      title: 'Street Photography Guide',
      description: 'Master the art of candid storytelling on the streets.',
      coverImage:
        'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&q=80&w=1000',
      price: 99,
      status: 'draft',
      author: { name: 'Alice Photographer', avatar: '' },
    },
  ]);

  getCourses() {
    return this.courses.asReadonly();
  }

  getCourse(id: string) {
    return this.courses().find((c) => c.id === id);
  }

  deleteCourse(id: string) {
    this.courses.update((courses) => courses.filter((c) => c.id !== id));
  }

  updateCourse(updatedCourse: Course) {
    this.courses.update((courses) =>
      courses.map((c) => (c.id === updatedCourse.id ? updatedCourse : c)),
    );
  }
}
