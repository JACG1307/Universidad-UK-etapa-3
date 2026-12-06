import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';

@Directive({
  selector: '[minQueryLength]',
  standalone: true,
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: MinQueryLengthDirective,
      multi: true,
    },
  ],
})
export class MinQueryLengthDirective implements Validator {
  @Input('minQueryLength') minLength = 3;

  public validate(control: AbstractControl): { [key: string]: any } | null {
    const value = control.value;
    if (value === null || value === undefined || String(value).trim().length === 0) {
      return null;
    }

    const cleanLength = String(value).trim().length;
    if (cleanLength < this.minLength) {
      return {
        minQueryLength: {
          requiredLength: this.minLength,
          actualLength: cleanLength,
        },
      };
    }

    return null;
  }
}
