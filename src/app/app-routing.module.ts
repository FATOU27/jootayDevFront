import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
    {
    path: '',
    redirectTo: 'questions',
    pathMatch: 'full'
  },
  {
    path: 'questions',
    loadChildren: () =>
      import('./features/questions/questions.module')
        .then(m => m.QuestionsModule)
  },
  {
  path: 'simulation',
  loadChildren: () =>
    import('./features/simulation/simulation.module')
      .then(m => m.SimulationModule)
},
  {
    path: '**',
    redirectTo: 'questions'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
