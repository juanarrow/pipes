import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sortArray',
  standalone: true
})
export class SortArrayPipe implements PipeTransform {
  transform(array: any[], direction: 'asc' | 'desc' = 'asc'): any[] {
    if (!array || array.length === 0) return array;
    
    const sorted = [...array].sort((a, b) => {
      if (typeof a === 'number' && typeof b === 'number') {
        return a - b;
      }
      return String(a).localeCompare(String(b));
    });
    
    return direction === 'desc' ? sorted.reverse() : sorted;
  }
}

