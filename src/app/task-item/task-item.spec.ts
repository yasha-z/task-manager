import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';

import { TaskItem } from './task-item';
import { Task } from '../task.model';

describe('TaskItem', () => {
  let component: TaskItem;
  let fixture: ComponentFixture<TaskItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskItem],
      providers: [provideRouter([])]
    }).compileComponents();
//fixture ka kaam ye hai ki ye component ko create karta hai aur uske instance ko return karta hai
// Isse hum component ke methods aur properties ko test kar sakte hain
    fixture = TestBed.createComponent(TaskItem);
    component = fixture.componentInstance;
    component.task = {
      id: 1,
      title: 'Write tests',
      completed: false,
      priority: 'High'
    } satisfies Task;//satisfies keyword ka use karke hum ye ensure karte hain ki ye object Task interface ke saath compatible hai
    fixture.detectChanges();//detectChanges method ka use karke hum ye ensure karte hain ki component ke template me changes reflect ho rahe hain
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render a colored priority badge', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.priority-high')).not.toBeNull();//checking if the element with css class priority-high is present
    expect(compiled.textContent).toContain('Write tests');
  });
});
