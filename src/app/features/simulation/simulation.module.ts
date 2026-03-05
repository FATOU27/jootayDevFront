import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SimulationRoutingModule } from './simulation-routing.module';

import { SimulationConfigComponent } from './simulation-config/simulation-config.component';
import { SimulationPlayComponent } from './simulation-play/simulation-play.component';
import { SimulationResultsComponent } from './simulation-results/simulation-results.component';

@NgModule({
  declarations: [
    SimulationConfigComponent,
    SimulationPlayComponent,
    SimulationResultsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    SimulationRoutingModule
  ]
})
export class SimulationModule {}