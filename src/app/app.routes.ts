import { Routes } from '@angular/router';
import { TaskList } from './task-list/task-list';
import { Taskdetails } from './taskdetails/taskdetails';

export const routes: Routes = [

    { path: 'tasks', component: TaskList },
    { path: 'tasks/:id', component: Taskdetails },//show the task detail component when the url has tasks/:id path
    { path: '', redirectTo: '/tasks', pathMatch: 'full' }//redirect to tasks path if the url is empty
];

