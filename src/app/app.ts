import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TareaFormComponent } from './tarea-form-component/tarea-form-component';
import { FormTareaComponent } from './form-tarea-component/form-tarea-component';
import { TareaTdfComponent } from './tarea-tdf-component/tarea-tdf-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,         
    TareaFormComponent,
    FormTareaComponent,
    TareaTdfComponent
  ],
  templateUrl: './app.html'
})
export class AppComponent {
  onTareaGuardada(tarea: { titulo: string }): void {
    console.log('Desde hijo:', tarea);
  }
}
