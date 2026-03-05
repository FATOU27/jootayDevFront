import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Question, QuestionCategory } from '../models/question.model';
import { SaveSessionRequest, SessionResponse } from '../models/simulation.model';

@Injectable({
  providedIn: 'root'
})
export class SimulationService {

  private readonly API_URL = `${environment.apiUrl}/simulation`;

  constructor(private http: HttpClient) {}

  getRandomQuestions(category?: QuestionCategory, count: number = 10): Observable<Question[]> {
    let params = new HttpParams().set('count', count);
    if (category) params = params.set('category', category);
    return this.http.get<Question[]>(`${this.API_URL}/questions`, { params });
  }

  saveSession(request: SaveSessionRequest): Observable<SessionResponse> {
    return this.http.post<SessionResponse>(`${this.API_URL}/session`, request);
  }

  getHistory(): Observable<SessionResponse[]> {
    return this.http.get<SessionResponse[]>(`${this.API_URL}/history`);
  }
}