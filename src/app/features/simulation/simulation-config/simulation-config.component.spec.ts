import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimulationConfigComponent } from './simulation-config.component';

describe('SimulationConfigComponent', () => {
  let component: SimulationConfigComponent;
  let fixture: ComponentFixture<SimulationConfigComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SimulationConfigComponent]
    });
    fixture = TestBed.createComponent(SimulationConfigComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
