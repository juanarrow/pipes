import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'yesNo',
  standalone: true
})
export class YesNoPipe implements PipeTransform {
  transform(value: boolean, labels?: { true: string, false: string }): string {
    const defaultLabels = { true: 'Sí', false: 'No' };
    const useLabels = labels || defaultLabels;
    return value ? useLabels.true : useLabels.false;
  }
}

