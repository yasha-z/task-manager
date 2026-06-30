import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SimpleTask, PriorityLevel } from './practice';
class Greeter {

  public userName: string;

  
  constructor(initialName: string) {
    this.userName = initialName;
  }

  //this store internally 
  generateMessage(): string {
    if (!this.userName) return 'Welcome to the Task Manager!';//if userName is empty then return this
    return `Welcome back, ${this.userName}`;
  }

  // for overriding value if not used instantiate object again and again
  setNewName(newName: string): void {
    this.userName = newName;
  }
}
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],//mention other components here if we want to use them in this component
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {
  protected readonly title = signal('task-manager');
//  badTask: SimpleTask = {
//   id: 1,
//   title: 'Learn Angular',
//   isComplete: false,
//   priority: 'HIGH' //checking for errors

  goodtask: SimpleTask ={

   id: 2,
  title: 'Learn Angular',
  isComplete: false,
  priority: PriorityLevel.High
  } 

  myGreeter = new Greeter('Yasha Zainab');
//updated thru input field

  onNameChange(event: Event): void {
    const inputElement = event.target as HTMLInputElement;//specifcally typecasted to give inputfield data
    
    
    this.myGreeter.setNewName(inputElement.value);//since input field we can use .value
  }
};