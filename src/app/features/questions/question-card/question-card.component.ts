import { Component, Input, OnInit } from '@angular/core';
import { ProgressStatus } from '../../../core/models/progress.model';
import { CATEGORY_LABELS, DIFFICULTY_LABELS, Question } from '../../../core/models/question.model';
import { ProgressService } from '../../../core/services/progress.service';

@Component({
  selector: 'app-question-card',
  templateUrl: './question-card.component.html',
  styleUrls: ['./question-card.component.css']
})
export class QuestionCardComponent implements OnInit {

  @Input() question!: Question;

  revealed = false;
  status: ProgressStatus | null = null;

  categoryLabels = CATEGORY_LABELS;
  difficultyLabels = DIFFICULTY_LABELS;

  constructor(private progressService: ProgressService) {}

  ngOnInit(): void {
    this.status = this.progressService.getStatus(this.question.id);
  }

  toggle(): void {
    this.revealed = !this.revealed;
  }

  markAs(status: ProgressStatus): void {
    this.status = status;
    this.progressService.setStatus(this.question.id, status).subscribe();
  }
}