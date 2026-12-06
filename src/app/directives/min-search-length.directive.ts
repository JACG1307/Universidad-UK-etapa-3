import { Directive, forwardRef } from '@angular/core'
import {
  AbstractControl,
  NG_VALIDATORS,
  Validator,
} from '@angular/forms'

@Directive({
  selector: '[appMinSearchLength]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => MinSearchLengthDirective),
      multi: true,
    },
  ],
})
export class MinSearchLengthDirective implements Validator {
  validate(control: AbstractControl): { [key: string]: any } | null {
    const value = control.value || ''

    if (value.length > 0 && value.length < 3) {
      return {
        minSearchLength: true,
      }
    }

    return null
  }
}


