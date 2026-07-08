import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, map, of } from 'rxjs';
import { TaskService } from '../services/task';

@Component({
  selector: 'app-taskdetails',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './taskdetails.html',
  styleUrl: './taskdetails.scss',
})
export class Taskdetails implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private taskService = inject(TaskService);

  taskId = 0;
  loading = false;
  saving = false;
  errorMessage = '';
  completed = false;


  //here we are creating a form group with two form controls, title and priority.
  //  We are also adding validators to the form controls. 
  // title form control is required and has a maximum length of 100 characters. The priority form control is required.
  form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    priority: ['', Validators.required]
  });

  ngOnInit(): void {
    const idFromRoute = Number(this.route.snapshot.paramMap.get('id'));
    this.taskId = Number.isNaN(idFromRoute) ? 0 : idFromRoute;//this will check if the id from the url is a number or not
    // If it is not a number, it will set the taskId to 0, if it is a number, it will set the taskId to the number from the url.

    console.log('id from the url', this.taskId);

    if (!this.taskId) {
      this.errorMessage = 'Invalid task id.';
      return;
    }

    this.loadTask();
  }

  loadTask(): void {
    this.loading = true;
    this.errorMessage = '';

    this.taskService
      .getTaskById(this.taskId)
      .pipe(
        catchError((error) => {
          console.error(error);
          return this.taskService.getTasks().pipe(
            map((tasks) => tasks.find((task) => task.id === this.taskId) ?? null),
            catchError((fallbackError) => {
              console.error(fallbackError);
              this.errorMessage = 'Failed to load task.';
              return of(null);
            })
          );
        })
      )
      .subscribe((task) => {
        this.loading = false;
        if (!task) return;

        this.form.patchValue({
          title: task.title,
          priority: task.priority
        });
        this.completed = task.completed;
      });
  }

  saveTask(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const title = (this.form.value.title ?? '').trim();
    const priority = (this.form.value.priority ?? '').trim();
    if (!title || !priority) return;

    this.saving = true;
    this.errorMessage = '';

    this.taskService
      .updateTask(this.taskId, title, priority, this.completed)
      .pipe(
        catchError((error) => {
          console.error(error);
          this.errorMessage = 'Failed to save task.';
          return of(null);
        })
      )
      .subscribe((updated) => {
        this.saving = false;
        if (updated === null) return;

        this.router.navigate(['/tasks']);
      });
  }
}
