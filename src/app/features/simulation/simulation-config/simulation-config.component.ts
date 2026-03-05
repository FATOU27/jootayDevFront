import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ALL_CATEGORIES, CATEGORY_LABELS, QuestionCategory } from '../../../core/models/question.model';
import { SimulationService } from '../../../core/services/simulation.service';

@Component({
  selector: 'app-simulation-config',
  templateUrl: './simulation-config.component.html',
  styleUrls: ['./simulation-config.component.css']
})
export class SimulationConfigComponent {

  selectedCategory: QuestionCategory | '' = '';
  isLoading = false;

  categories = ALL_CATEGORIES.map(cat => ({
    value: cat,
    label: CATEGORY_LABELS[cat]
  }));

  constructor(
    private simulationService: SimulationService,
    private router: Router
  ) {}

  start(): void {
    this.isLoading = true;
    this.simulationService.getRandomQuestions(
      this.selectedCategory || undefined, 10
    ).subscribe({
      next: (questions) => {
        // Stocker les questions dans le state de navigation
        this.router.navigate(['/simulation/play'], {
          state: {
            questions,
            category: this.selectedCategory || null
          }
        });
      },
      error: () => { this.isLoading = false; }
    });
  }
}
