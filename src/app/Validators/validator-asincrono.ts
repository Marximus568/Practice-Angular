import { AsyncValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';
import { map, catchError, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export function tituloDisponibleValidator(http: HttpClient): AsyncValidatorFn {
  return (control: AbstractControl) => {
    return http.get<{ disponible: boolean }>(`/api/tareas/disponible?titulo=${control.value}`)
      .pipe(
        map(res => (res.disponible ? null : { tituloOcupado: true })),
        catchError(() => of(null))
      );
  };
}