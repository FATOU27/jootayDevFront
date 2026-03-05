import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Question, QuestionCategory } from '../../../core/models/question.model';

const QUESTION_TIME = 120;
const SESSION_KEY = 'simulation_session';

@Component({
  selector: 'app-simulation-play',
  templateUrl: './simulation-play.component.html',
  styleUrls: ['./simulation-play.component.css']
})
export class SimulationPlayComponent implements OnInit, OnDestroy {

  questions: Question[] = [];
  category: QuestionCategory | null = null;

  currentIndex = 0;
  revealed = false;
  sessionStartTime = 0;

  timeLeft = QUESTION_TIME;
  timerInterval: any = null;
  answers: ('KNOWN' | 'UNKNOWN')[] = [];

  get currentQuestion(): Question {
    return this.questions[this.currentIndex];
  }

  get progress(): number {
    return (this.currentIndex / this.questions.length) * 100;
  }

  get timerPercent(): number {
    return (this.timeLeft / QUESTION_TIME) * 100;
  }

  get timerColor(): string {
    if (this.timeLeft > 60) return 'var(--junior)';
    if (this.timeLeft > 30) return 'var(--mid)';
    return 'var(--senior)';
  }

  get formattedTime(): string {
    const m = Math.floor(this.timeLeft / 60);
    const s = this.timeLeft % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras?.state as any;

    if (state?.questions?.length) {
      this.questions = state.questions;
      this.category = state.category;
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({
        questions: state.questions,
        category: state.category
      }));
    } else {
      const saved = sessionStorage.getItem(SESSION_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        this.questions = parsed.questions;
        this.category = parsed.category;
      } else {
        this.router.navigate(['/simulation']);
      }
    }
  }

  ngOnInit(): void {
    this.sessionStartTime = Date.now();
    this.startTimer();
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  startTimer(): void {
    this.timeLeft = QUESTION_TIME;
    this.clearTimer();
    this.timerInterval = setInterval(() => {
      this.timeLeft--;
      if (this.timeLeft <= 0) this.onTimeUp();
    }, 1000);
  }

  clearTimer(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  onTimeUp(): void {
    this.clearTimer();
    if (!this.revealed) this.revealed = true;
    setTimeout(() => this.answer('UNKNOWN'), 800);
  }

  reveal(): void {
    this.revealed = true;
  }

  answer(status: 'KNOWN' | 'UNKNOWN'): void {
    this.answers.push(status);
    this.clearTimer();

    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
      this.revealed = false;
      this.startTimer();
    } else {
      this.finishSession();
    }
  }

  finishSession(): void {
    sessionStorage.removeItem(SESSION_KEY);
    const durationSeconds = Math.floor((Date.now() - this.sessionStartTime) / 1000);
    const score = this.answers.filter(a => a === 'KNOWN').length;
    const unknownQuestionIds = this.questions
      .filter((_, i) => this.answers[i] === 'UNKNOWN')
      .map(q => q.id);

    this.router.navigate(['/simulation/results'], {
      state: {
        questions: this.questions,
        answers: this.answers,
        score,
        category: this.category,
        durationSeconds,
        unknownQuestionIds
      }
    });
  }
}