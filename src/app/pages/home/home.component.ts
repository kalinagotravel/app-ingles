import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProgressService, Progress } from '../../core/progress.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <section class="card">
      <h1>Inglés para atender al viajero</h1>
      @if (progress(); as p) {
        <p class="meta">
          Hoy llevas <strong>{{ today(p) }}</strong> de <strong>{{ p.dailyGoalMinutes }}</strong> minutos.
        </p>
        <progress [value]="today(p)" [max]="p.dailyGoalMinutes" aria-label="Progreso de hoy"></progress>
        <p>Racha: <strong>{{ streak(p) }}</strong> día(s) seguidos cumpliendo la meta.</p>
      } @else {
        <p>Cargando tu progreso…</p>
      }
      <a class="btn" routerLink="/lecciones">Ir a las lecciones</a>
    </section>
    <p class="aviso">
      Contenido en revisión: todas las lecciones están marcadas como “no revisado por nativo”.
      El progreso se guarda solo en este dispositivo.
    </p>
  `,
  styles: [`
    .card { background: #fff; border-radius: 12px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,.08); }
    .meta { font-size: 1.05rem; }
    progress { width: 100%; height: 18px; }
    .btn { display: inline-block; margin-top: 12px; min-height: 44px; line-height: 44px; padding: 0 18px; border-radius: 8px; background: #3E4095; color: #fff; text-decoration: none; }
    .aviso { font-size: .9rem; color: #4a4a4a; }
  `],
})
export class HomeComponent implements OnInit {
  private readonly store = inject(ProgressService);
  readonly progress = signal<Progress | null>(null);

  async ngOnInit(): Promise<void> {
    this.progress.set(await this.store.load());
  }

  today(p: Progress): number {
    return this.store.todayMinutes(p);
  }

  streak(p: Progress): number {
    return this.store.streak(p);
  }
}
