import { Injectable } from '@angular/core';

/**
 * Progreso guardado SOLO en el dispositivo (IndexedDB). Fase 1: sin servidor.
 * No se guarda audio, ni datos personales.
 */

export type LessonStatus = 'nueva' | 'en-curso' | 'dominada';

export interface Session {
  id: string;
  /** Fecha local en formato AAAA-MM-DD. */
  date: string;
  minutes: number;
  lessonId: string;
}

export interface Progress {
  dailyGoalMinutes: number;
  sessions: Session[];
  lessonStatus: Record<string, LessonStatus>;
}

const DB_NAME = 'app-ingles';
const DB_VERSION = 1;
const STORE = 'kv';
const KEY = 'progress';

const EMPTY: Progress = {
  dailyGoalMinutes: 30,
  sessions: [],
  lessonStatus: {},
};

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) {
        req.result.createObjectStore(STORE, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function localDate(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private cache: Progress | null = null;

  async load(): Promise<Progress> {
    if (this.cache) return this.cache;
    const db = await openDb();
    const value = await new Promise<Progress | undefined>((resolve, reject) => {
      const req = db.transaction(STORE, 'readonly').objectStore(STORE).get(KEY);
      req.onsuccess = () => resolve(req.result?.value as Progress | undefined);
      req.onerror = () => reject(req.error);
    });
    db.close();
    this.cache = value ?? structuredClone(EMPTY);
    return this.cache;
  }

  private async save(progress: Progress): Promise<void> {
    this.cache = progress;
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put({ key: KEY, value: progress });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  }

  async addSession(lessonId: string, minutes: number): Promise<void> {
    const p = await this.load();
    p.sessions.push({
      id: crypto.randomUUID(),
      date: localDate(),
      minutes: Math.max(1, Math.round(minutes)),
      lessonId,
    });
    await this.save(p);
  }

  async setStatus(lessonId: string, status: LessonStatus): Promise<void> {
    const p = await this.load();
    p.lessonStatus[lessonId] = status;
    await this.save(p);
  }

  async setDailyGoal(minutes: number): Promise<void> {
    const p = await this.load();
    p.dailyGoalMinutes = minutes;
    await this.save(p);
  }

  /** Minutos acumulados hoy. */
  todayMinutes(p: Progress): number {
    const today = localDate();
    return p.sessions.filter((s) => s.date === today).reduce((a, s) => a + s.minutes, 0);
  }

  /**
   * Racha: días seguidos, hasta hoy (o hasta ayer si hoy aún no cumple la meta),
   * en los que se alcanzó la meta diaria.
   */
  streak(p: Progress): number {
    const totals = new Map<string, number>();
    for (const s of p.sessions) totals.set(s.date, (totals.get(s.date) ?? 0) + s.minutes);

    let count = 0;
    const cursor = new Date();
    if ((totals.get(localDate(cursor)) ?? 0) < p.dailyGoalMinutes) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while ((totals.get(localDate(cursor)) ?? 0) >= p.dailyGoalMinutes) {
      count++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }
}
