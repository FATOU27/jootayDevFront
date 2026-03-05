import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionFilterComponent } from './question-filter.component';

describe('QuestionFilterComponent', () => {
  let component: QuestionFilterComponent;
  let fixture: ComponentFixture<QuestionFilterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [QuestionFilterComponent]
    });
    fixture = TestBed.createComponent(QuestionFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
