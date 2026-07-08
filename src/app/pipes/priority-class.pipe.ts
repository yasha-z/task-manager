import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'priorityClass',
  standalone: true
})
export class PriorityClassPipe implements PipeTransform {
  transform(priority: string | null | undefined): Record<string, boolean> {
    const normalized = (priority ?? '').trim().toLowerCase();//if priority is null or undefined, use an empty string instead

    return {//any class that is true will be applied to the element, any class that is false will not be applied to the element
      'priority-chip': true,
      'priority-low': normalized === 'low',
      'priority-medium': normalized === 'medium',
      'priority-high': normalized === 'high',
      'priority-unknown': !normalized || !['low', 'medium', 'high'].includes(normalized)//if priority is null, undefined, or not one of the expected values, apply the unknown class
    };
  }
}