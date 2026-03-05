import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { GlobalStats, ProgressStatus, UserProgress } from '../models/progress.model';

const STORAGE_KEY = 'interview_ready_progress';

@Injectable({
  providedIn: 'root'
})
export class ProgressService {

  private readonly API_URL = `${environment.apiUrl}/progress`;

  // BehaviorSubject pour notifier les composants en temps réel
  private progressMap$ = new BehaviorSubject<Map<number, ProgressStatus>>(this.loadFromStorage());

  constructor(private http: HttpClient) {}

  // ---- Lecture ----

  getProgressMap(): Observable<Map<number, ProgressStatus>> {
    return this.progressMap$.asObservable();
  }

  getStatus(questionId: number): ProgressStatus | null {
    return this.progressMap$.getValue().get(questionId) ?? null;
  }

  getStats(): Observable<GlobalStats> {
    return this.http.get<GlobalStats>(`${this.API_URL}/stats`).pipe(
      catchError(() => of(this.computeLocalStats()))
    );
  }

  getUnknownQuestionIds(): number[] {
    const map = this.progressMap$.getValue();
    return Array.from(map.entries())
      .filter(([, status]) => status === 'UNKNOWN')
      .map(([id]) => id);
  }

  // ---- Écriture ----

  setStatus(questionId: number, status: ProgressStatus): Observable<UserProgress> {
    // Mise à jour locale immédiate (optimistic update)
    const map = new Map(this.progressMap$.getValue());
    map.set(questionId, status);
    this.progressMap$.next(map);
    this.saveToStorage(map);

    // Sync avec le back
    return this.http.post<UserProgress>(
      `${this.API_URL}/${questionId}`,
      null,
      { params: { status } }
    ).pipe(
      catchError(() => of({ questionId, status, updatedAt: new Date().toISOString() }))
    );
  }

  reset(): Observable<void> {
    this.progressMap$.next(new Map());
    localStorage.removeItem(STORAGE_KEY);
    return this.http.delete<void>(`${this.API_URL}/reset`).pipe(
      catchError(() => of(undefined))
    );
  }

  // ---- localStorage fallback ----

  private loadFromStorage(): Map<number, ProgressStatus> {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Map();
      const entries: [number, ProgressStatus][] = JSON.parse(raw);
      return new Map(entries);
    } catch {
      return new Map();
    }
  }

  private saveToStorage(map: Map<number, ProgressStatus>): void {
    const entries = Array.from(map.entries());
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }

  private computeLocalStats(): GlobalStats {
    const map = this.progressMap$.getValue();
    const known = Array.from(map.values()).filter(s => s === 'KNOWN').length;
    const unknown = Array.from(map.values()).filter(s => s === 'UNKNOWN').length;
    return {
      total: map.size,
      known,
      unknown,
      untouched: 0,
      byCategory: []
    };
  }
}