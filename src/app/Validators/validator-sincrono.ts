import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function noPalabrasProhibidas(...prohibidas: string[]): ValidatorFn {
  const lista = prohibidas.map(p => p.toLowerCase());
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = (control.value ?? '').toLowerCase();
    return lista.some(p => valor.includes(p))
      ? { palabraProhibida: true }
      : null;
  };
}