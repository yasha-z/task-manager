import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Task } from '../task.model';
import { PriorityClassPipe } from '../pipes/priority-class.pipe';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [RouterLink, NgClass, PriorityClassPipe],//standalone component imports
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss'
})
export class TaskItem {
  @Input() task!: Task;//input comes from the parent component to the child component, we are passing the task object from the parent component to the child component

  @Output() taskToggle = new EventEmitter<number>();//ouput comes from the child component to the parent component, we are emitting the id of the task that was toggled
  @Output() taskRemove = new EventEmitter<number>();

  toggleTask(): void {
    this.taskToggle.emit(this.task.id);
  }

  deleteTask(): void {
    this.taskRemove.emit(this.task.id);
  }
}