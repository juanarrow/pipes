import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'repeat',
  standalone: true
})
export class RepeatPipe implements PipeTransform {
  transform(value: string, times: number = 1): string {
    if (!value || times < 1) return value;
    return value.repeat(times);
  }
}

