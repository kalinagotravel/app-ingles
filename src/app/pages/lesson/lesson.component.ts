import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { findLesson, Lesson } from '../../content/lessons';
import { ProgressService } from '../../core/progress.service';
import { speak, speechSupported } from '../../core/speech';

/**
 * Práctica sin micrófono (RF6): escuchar, repetir en voz alta y autoevaluarse.
 * El reconocimiento de voz NO está en esta versión.
 */
@Component({
  selector: 'app-lesson',
  imports: [RouterLink],
  template: `
    @if (lesson(); as l) {
      <p><a routerLink="/lecciones">← Lecciones</a></p>
      <h1>{{ l.title }}</h1>
      <p class="badge warn">Borrador · no revisado por nativo</p>
      <p class="meta">
        Marcadas: <strong>{{ checkedCount() }}</strong> de {{ l.phrases.length }}
      </p>

      <ol class="phrases">
        @for (p of l.phrases; track $index; let i = $index) {
          <li>
            <p class="en">{{ p.en }}</p>
            @if (showTranslation()) {
              <p class="es">{{ p.es }}</p>
            }
            <div class="row">
              <button type="button" (click)="listen(p.en, 1)" [disabled]="!voice">Escuchar</button>
              <button type="button" (click)="listen(p.en, 0.7)" [disabled]="!voice">Escuchar lento</button>
              <label>
                <input type="checkbox" [checked]="checked().has(i)" (change)="toggle(i)" />
                La dije en voz alta
              </label>
            </div>
          </li>
        }
      </ol>

      <div class="row">
        <button type="button" (click)="showTranslation.set(!showTranslation())">
          {{ showTranslation() ? 'Ocultar traducción' : 'Ver traducción' }}
        </button>
        <button type="button" class="primary" (click)="finish()" [disabled]="saving()">
          Terminar sesión
        </button>
      </div>
      @if (message()) {
        <p role="status">{{ message() }}</p>
      }
      @if (!voice) {
        <p class="meta">Este navegador no tiene voz de salida; puedes practicar leyendo en voz alta.</p>
      }
    } @else {
      <p>Lección no encontrada.</p>
    }
  `,
  styles: [`
    .phrases { padding-left: 20px; }
    .phrases li { background: #fff; border-radius: 10px; padding: 12px; margin-bottom: 10px; box-shadow: 0 1px 3px rgba(0,0,0,.08); }
    .en { font-weight: 600; margin: 0 0 4px; }
    .es { color: #555; margin: 0 0 8px; }
    .row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 6px; }
    button { min-height: 44px; padding: 0 14px; border-radius: 8px; border: 1px solid #3E4095; background: #fff; color: #3E4095; }
    button.primary { background: #3E4095; color: #fff; }
    button:disabled { opacity: .5; }
    label { min-height: 44px; display: inline-flex; align-items: center; gap: 6px; }
    .badge { display: inline-block; padding: 2px 8px; border-radius: 999px; background: #fff3d6; font-size: .85rem; }
    .meta { color: #444; }
  `],
})
export class LessonComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(ProgressService);

  readonly voice = speechSupported();
  readonly lesson = signal<Lesson | undefined>(undefined);
  readonly checked = signal<Set<number>>(new Set());
  readonly showTranslation = signal(true);
  readonly saving = signal(false);
  readonly message = signal('');
  readonly checkedCount = computed(() => this.checked().size);

  private startedAt = Date.now();

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    this.lesson.set(findLesson(id));
    this.startedAt = Date.now();
  }

  ngOnDestroy(): void {
    if (this.voice) window.speechSynthesis.cancel();
  }

  listen(text: string, rate: number): void {
    speak(text, rate);
  }

  toggle(i: number): void {
    const next = new Set(this.checked());
    if (next.has(i)) next.delete(i);
    else next.add(i);
    this.checked.set(next);
  }

  async finish(): Promise<void> {
    const l = this.lesson();
    if (!l) return;
    this.saving.set(true);
    const minutes = (Date.now() - this.startedAt) / 60000;
    await this.store.addSession(l.id, minutes);
    const done = this.checked().size === l.phrases.length;
    await this.store.setStatus(l.id, done ? 'dominada' : 'en-curso');
    this.message.set(done ? 'Lección marcada como dominada. Buen trabajo.' : 'Sesión guardada. Te faltan frases por marcar.');
    this.saving.set(false);
  }
}
