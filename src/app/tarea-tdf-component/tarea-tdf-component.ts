import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-tarea-tdf',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './tarea-tdf-component.html'
})
export class TareaTdfComponent {
  tarea = { titulo: 'Ciencias de la computacion' };

  guardar() {
    console.log('Guardando tarea (TDF):', this.tarea);
  }
}