import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ALL_DIFFICULTIES, CATEGORY_LABELS, Difficulty, DIFFICULTY_LABELS, Question, QuestionCategory } from '../../../core/models/question.model';
import { ProgressService } from '../../../core/services/progress.service';
import { QuestionFilters, QuestionService } from '../../../core/services/question.service';

@Component({
  selector: 'app-question-list',
  templateUrl: './question-list.component.html',
  styleUrls: ['./question-list.component.css']
})
export class QuestionListComponent implements OnInit {

  questions: Question[] = [];
  filteredQuestions: Question[] = [];
  isLoading = false;
  errorMessage = '';
  onlyUnknown = false;

  searchKeyword = '';
  selectedCategory: QuestionCategory | '' = '';
  selectedDifficulty: Difficulty | '' = '';

  difficulties = ALL_DIFFICULTIES;
  difficultyLabels = DIFFICULTY_LABELS;
  categoryLabels = CATEGORY_LABELS;

  constructor(
    private questionService: QuestionService,
    private progressService: ProgressService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.selectedCategory = (params['category'] as QuestionCategory) || '';
      this.onlyUnknown = params['onlyUnknown'] === 'true';
      this.loadQuestions();
    });
  }

  loadQuestions(): void {
    this.isLoading = true;
    this.errorMessage = '';

    const filters: QuestionFilters = {
      category: this.selectedCategory || undefined,
      difficulty: this.selectedDifficulty || undefined
    };

    this.questionService.getAll(filters).subscribe({
      next: (data) => {
        this.questions = data;
        this.applyFilters();
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = err.message;
        this.isLoading = false;
      }
    });
  }

  onFilterChange(): void { this.loadQuestions(); }
  onSearchChange(): void { this.applyFilters(); }

  resetFilters(): void {
    this.searchKeyword = '';
    this.selectedCategory = '';
    this.selectedDifficulty = '';
    this.onlyUnknown = false;
    this.loadQuestions();
  }

  private applyFilters(): void {
    let result = [...this.questions];

    // Filtre ratées
    if (this.onlyUnknown) {
      const unknownIds = new Set(this.progressService.getUnknownQuestionIds());
      result = result.filter(q => unknownIds.has(q.id));
    }

    // Filtre recherche
    const keyword = this.searchKeyword.toLowerCase().trim();
    if (keyword) {
      result = result.filter(q =>
        q.title.toLowerCase().includes(keyword) ||
        q.answer.toLowerCase().includes(keyword)
      );
    }

    this.filteredQuestions = result;
  }
}