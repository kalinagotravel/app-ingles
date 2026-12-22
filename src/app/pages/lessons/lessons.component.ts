import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORY_LABELS, LESSONS, Lesson } from '../../content/lessons';
import { ProgressService, LessonStatus, Progress } from '../../core/progress.service';

interface LessonRow {
  lesson: Lesson;
  status: LessonStatus;
}

@Component({
  selector: 'app-lessons',
  imports: [RouterLink],
  template: `
    <h1>Lecciones</h1>
    @for (cat of categories; track cat) {
      <section class="card">
        <h2>{{ labels[cat] }}</h2>
        <ul>
          @for (row of byCategory(cat); track row.lesson.id) {
            <li>
              <a [routerLink]="['/lecciones', row.lesson.id]">{{ row.lesson.title }}</a>
              <span class="badge">{{ statusLabel(row.status) }}</span>
              <span class="badge warn">no revisado por nativo</span>
            </li>
          }
        </ul>
      </section>
    }
  `,
  styles: [`
    .card { background: #fff; border-radius: 12px; padding: 16px; margin-bottom: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.08); }
    h2 { font-size: 1.1rem; margin: 0 0 8px; }
    ul { list-style: none; padding: 0; margin: 0; }
    li { padding: 10px 0; border-top: 1px solid #eee; }
    a { color: #3E4095; font-weight: 600; min-height: 44px; display: inline-flex; align-items: center; }
    .badge { display: inline-block; font-size: .78rem; padding: 2px 8px; border-radius: 999px; background: #eef; margin-left: 6px; }
    .badge.warn { background: #fff3d6; }
  `],
})
export class LessonsComponent implements OnInit {
  private readonly store = inject(ProgressService);
  readonly labels = CATEGORY_LABELS;
  readonly categories = Object.keys(CATEGORY_LABELS) as (keyof typeof CATEGORY_LABELS)[];
  readonly progress = signal<Progress | null>(null);

  async ngOnInit(): Promise<void> {
    this.progress.set(await this.store.load());
  }

  byCategory(cat: string): LessonRow[] {
    const p = this.progress();
    return LESSONS.filter((l) => l.category === cat).map((lesson) => ({
      lesson,
      status: p?.lessonStatus[lesson.id] ?? 'nueva',
    }));
  }

  statusLabel(s: LessonStatus): string {
    return s === 'nueva' ? 'Nueva' : s === 'en-curso' ? 'En curso' : 'Dominada';
  }
}
