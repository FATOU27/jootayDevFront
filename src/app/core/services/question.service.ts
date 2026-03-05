import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Difficulty, Question, QuestionCategory } from '../models/question.model';

export interface QuestionFilters {
  category?: QuestionCategory;
  difficulty?: Difficulty;
}

@Injectable({
  providedIn: 'root'
})
export class QuestionService {
 private readonly API_URL = `${environment.apiUrl}/questions`;

  constructor(private http: HttpClient) {}

  // ---- READ ----

  getAll(filters?: QuestionFilters): Observable<Question[]> {
    let params = new HttpParams();
    if (filters?.category)   params = params.set('category', filters.category);
    if (filters?.difficulty) params = params.set('difficulty', filters.difficulty);
    return this.http.get<Question[]>(this.API_URL, { params }).pipe(
      catchError(this.handleError)
    );
  }

  getById(id: number): Observable<Question> {
    return this.http.get<Question>(`${this.API_URL}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  // ---- WRITE ----

  create(question: Omit<Question, 'id'>): Observable<Question> {
    return this.http.post<Question>(this.API_URL, question).pipe(
      catchError(this.handleError)
    );
  }

  update(id: number, question: Partial<Question>): Observable<Question> {
    return this.http.put<Question>(`${this.API_URL}/${id}`, question).pipe(
      catchError(this.handleError)
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  // ---- ERROR HANDLER ----

  private handleError(error: any): Observable<never> {
    console.error('QuestionService error:', error);
    const message = error?.error?.message ?? 'Une erreur est survenue';
    return throwError(() => new Error(message));
  }
}

