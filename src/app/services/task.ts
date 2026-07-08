import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../task.model';

@Injectable({//for dependency injection
  providedIn: 'root'
})
export class TaskService {
  private readonly apiUrl = 'http://localhost:5241/api/Tasks';
  private http = inject(HttpClient);//angular will inject the http client into this service

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  getTaskById(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.apiUrl}/${id}`);
  }

  createTask(title: string, priority: string): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, {
      title,
      completed: false,
      priority
    });
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  toggleTask(task: Task): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${task.id}/toggle`, null);//null because we don't need to send any data in the body of the request
  }

  updateTask(id: number, title: string, priority: string, completed: boolean): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, {
      id,
      title,
      priority,
      completed
    });
  }
}