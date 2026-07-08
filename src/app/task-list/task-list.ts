import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, finalize, of } from 'rxjs';
import { Task } from '../task.model';
import { TaskItem } from '../task-item/task-item';
import { TaskService } from '../services/task';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [ReactiveFormsModule, TaskItem],//standalone component imports
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss'
})
export class TaskList implements OnInit {
  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);

  tasks = signal<Task[]>([]);//array to hold tasks , using a signal to hold the tasks, so that we can update the UI when the tasks change
  taskCount = computed(() => this.tasks().length);
  loading = false;
  errorMessage = '';
  priorities = ['Low', 'Medium', 'High'];//these are the priorities that can be selected for a task
  
  //form group to hold the form controls for adding a new task
  form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(100)]], //"" here
    priority: ['', Validators.required]
  });

  ngOnInit(): void {//lifecycle hook that is called after the component is initialized
    this.loadTasks();
  }

  loadTasks(): void {
    // this.loading = true;
    this.errorMessage = '';

    this.taskService
      .getTasks()
      .pipe(
        catchError((error) => {
          console.error(error);
          this.errorMessage = 'Failed to load tasks.';
          return of([] as Task[]);
        }),
        finalize(() => {//cleanup logic after observable completes
          this.loading = false;
        })
      )
      .subscribe((tasks) => {
        this.tasks.set(tasks);
      });
  }

  addTask(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }//if the form is invalid, mark all fields as touched to show validation errors

    const title = (this.form.value.title ?? '').trim();
    const priority = (this.form.value.priority ?? '').trim();
    if (!title || !priority) return;

    // this.loading = true;
    this.errorMessage = '';

    this.taskService
      .createTask(title, priority)
      .pipe(
        catchError((error) => {
          console.error(error);
          this.errorMessage = 'Failed to create task.';
          return of(null);
        }),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((createdTask) => {
        if (createdTask) {
          this.tasks.update((currentTasks) => [...currentTasks, createdTask]);//means create a new array with the existing tasks and the newly created task
          this.form.reset({ title: '', priority: '' });//reset the form after adding a task
        }
      });
  }

  deleteTask(id: number): void {
    // this.loading = true;
    this.errorMessage = '';

    this.taskService
      .deleteTask(id)
      .pipe(
        catchError((error) => {//handles the http error
          console.error(error);
          this.errorMessage = 'Failed to delete task.';
          return of(null);
        }),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe(() => {
        this.tasks.update((currentTasks) => currentTasks.filter((task) => task.id !== id));//filter out the deleted task from the tasks array
      });
  }

  toggleTask(id: number): void {
    const task = this.tasks().find((currentTask) => currentTask.id === id);
    if (!task) return;

    // this.loading = true;
    this.errorMessage = '';

    this.taskService
      .toggleTask(task)
      .pipe(
        catchError((error) => {
          console.error(error);
          this.errorMessage = 'Failed to update task.';
          return of(void 0);//returning an observable of void
        }),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe(() => {
        this.tasks.update((currentTasks) => currentTasks.map((currentTask) =>
          currentTask.id === id
            ? { ...currentTask, completed: !currentTask.completed }//if the task id matches the id of the task that was toggled, create a new object with the same properties as the current task but with the completed property toggled
            : currentTask
        ));
      });
  }
}