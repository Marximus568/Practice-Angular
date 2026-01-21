import { Component, EventEmitter, Output } from '@angular/core';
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
  selector: 'app-form-tarea',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <input formControlName="titulo" placeholder="Título">
      <button type="submit" [disabled]="form.invalid">Guardar</button>
    </form>
  `
})
export class FormTareaComponent {
  @Output() guardado = new EventEmitter<{ titulo: string }>();

  form: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.form = this.fb.group({
      titulo: [
        'El futuro es hoy',
        [
          Validators.required,
          Validators.minLength(3),
          noPalabrasProhibidas('admin', 'root')
        ],
        [
          tituloDisponibleValidator(this.http)
        ]
      ]
    });
  }

  submit(): void {
    if (this.form.invalid) return;

    this.guardado.emit(this.form.value as { titulo: string });
    this.form.reset({ titulo: '' });
  }
}
