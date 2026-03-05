import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { QuestionCardComponent } from './question-card/question-card.component';
import { QuestionFilterComponent } from './question-filter/question-filter.component';
import { QuestionListComponent } from './question-list/question-list.component';
import { QuestionsRoutingModule } from './questions-routing.module';


@NgModule({
  declarations: [
   QuestionListComponent,
    QuestionCardComponent,
    QuestionFilterComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    QuestionsRoutingModule
  ]
})
export class QuestionsModule {}