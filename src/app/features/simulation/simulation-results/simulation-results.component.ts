import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Question, QuestionCategory } from '../../../core/models/question.model';
import { SessionResponse } from '../../../core/models/simulation.model';
import { SimulationService } from '../../../core/services/simulation.service';

@Component({
  selector: 'app-simulation-results',
  templateUrl: './simulation-results.component.html',
  styleUrls: ['./simulation-results.component.css']
})
export class SimulationResultsComponent implements OnInit {

  score = 0;
  totalQuestions = 0;
  durationSeconds = 0;
  category: QuestionCategory | null = null;
  unknownQuestions: Question[] = [];
  answers: ('KNOWN' | 'UNKNOWN')[] = [];
  questions: Question[] = [];

  session: SessionResponse | null = null;
  isSaving = true;

  get percentage(): number {
    return this.totalQuestions > 0
      ? Math.round((this.score / this.totalQuestions) * 100)
      : 0;
  }

  get formattedDuration(): string {
    const m = Math.floor(this.durationSeconds / 60);
    const s = this.durationSeconds % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  }

  get scoreLabel(): string {
    if (this.percentage >= 80) return '🏆 Excellent !';
    if (this.percentage >= 60) return '👍 Bon travail !';
    if (this.percentage >= 40) return '📚 Continue à réviser !';
    return '💪 Il faut retravailler ça !';
  }

  constructor(
    private router: Router,
    private simulationService: SimulationService
  ) {
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras?.state as any;
    if (!state) {
      this.router.navigate(['/simulation']);
      return;
    }
    this.score             = state.score;
    this.totalQuestions    = state.questions.length;
    this.durationSeconds   = state.durationSeconds;
    this.category          = state.category;
    this.answers           = state.answers;
    this.questions         = state.questions;
    this.unknownQuestions  = state.questions.filter((_: Question, i: number) =>
      state.answers[i] === 'UNKNOWN'
    );
  }

  ngOnInit(): void {
    this.simulationService.saveSession({
      category:           this.category || undefined,
      score:              this.score,
      totalQuestions:     this.totalQuestions,
      durationSeconds:    this.durationSeconds,
      unknownQuestionIds: this.unknownQuestions.map(q => q.id)
    }).subscribe({
      next:  (s) => { this.session = s; this.isSaving = false; },
      error: ()  => { this.isSaving = false; }
    });
  }

  retry(): void {
    this.router.navigate(['/simulation']);
  }

  goToReview(): void {
    this.router.navigate(['/questions'], { queryParams: { onlyUnknown: true } });
  }
}