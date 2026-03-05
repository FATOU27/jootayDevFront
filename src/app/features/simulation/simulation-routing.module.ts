import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SimulationConfigComponent } from './simulation-config/simulation-config.component';
import { SimulationPlayComponent } from './simulation-play/simulation-play.component';
import { SimulationResultsComponent } from './simulation-results/simulation-results.component';

const routes: Routes = [
  { path: '',        component: SimulationConfigComponent  },
  { path: 'play',    component: SimulationPlayComponent    },
  { path: 'results', component: SimulationResultsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SimulationRoutingModule {}