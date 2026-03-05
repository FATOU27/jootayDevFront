import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimulationPlayComponent } from './simulation-play.component';

describe('SimulationPlayComponent', () => {
  let component: SimulationPlayComponent;
  let fixture: ComponentFixture<SimulationPlayComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SimulationPlayComponent]
    });
    fixture = TestBed.createComponent(SimulationPlayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
