import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CategoryStats } from './core/models/progress.model';
import { ALL_CATEGORIES, CATEGORY_LABELS, QuestionCategory } from './core/models/question.model';
import { ProgressService } from './core/services/progress.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  selectedCategory: QuestionCategory | '' = '';
  showOnlyUnknown = false;

  categories = ALL_CATEGORIES.map(cat => ({
    value: cat,
    label: CATEGORY_LABELS[cat]
  }));

  categoryStats: Map<QuestionCategory, CategoryStats> = new Map();

  constructor(
    private router: Router,
    private progressService: ProgressService
  ) {}

  ngOnInit(): void {
    this.progressService.getStats().subscribe(stats => {
      stats.byCategory.forEach(s => this.categoryStats.set(s.category, s));
    });
  }

  getProgress(cat: QuestionCategory): number {
    return this.categoryStats.get(cat)?.percentage ?? 0;
  }

  selectCategory(cat: QuestionCategory | ''): void {
    this.selectedCategory = cat;
    this.showOnlyUnknown = false;
    this.router.navigate(['/questions'], {
      queryParams: cat ? { category: cat } : {}
    });
  }

  filterUnknown(): void {
    this.showOnlyUnknown = true;
    this.selectedCategory = '';
    this.router.navigate(['/questions'], {
      queryParams: { onlyUnknown: true }
    });
  }
}