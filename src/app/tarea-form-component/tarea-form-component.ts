import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';

import { noPalabrasProhibidas } from '..//Validators/validator-sincrono';
import { tituloDisponibleValidator } from '..//Validators/validator-asincrono';

@Component({
  selector: 'app-tarea-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tarea-form-component.html'
})
export class TareaFormComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.form = this.fb.group({
      titulo: [
        'Pequeño mundo',
        [
          Validators.required,
          Validators.minLength(3),
          noPalabrasProhibidas('demo', 'fake')
        ],
        [
          tituloDisponibleValidator(this.http)
        ]
      ],
      descripcion: [''],
      completada: [false]
    });
  }

  submit(): void {
    if (this.form.invalid) return;

    console.log('Guardando (RF):', this.form.value);

    this.form.reset({
      titulo: '',
      descripcion: '',
      completada: false
    });
  }
}
