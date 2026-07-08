interface Student {
  id: number;
  name: string;
  course: string;
}

const student: Student = {
  id: 1,
  name: "Yasha",
  course: "Computer Science"
};

console.log(student);

enum InternshipStatus {
  Applied,
  Interview,
  Selected,
  Rejected
}

const status1 = InternshipStatus.Applied;

console.log(status1);

function displayData<T>(data: T): T {
  return data;
}

console.log(displayData("Angular"));
console.log(displayData(100));
console.log(displayData(true));



export interface SimpleTask {
  id: number;
  title: string;
  isComplete: boolean;
  priority?: string; //the ? indicates that the property is optional
}

export enum PriorityLevel {
  Low = 'LOW',
  High = 'HIGH'
}

export function makeArray<T>(item: T): T[] {//take any type of data and return array of that type
  return [item];
}


console.log(makeArray<string>('Hello'));
console.log(makeArray<number>(99999));



export class Developer {
  name: string;
  role: string;

  constructor(name: string, role: string) {
    this.name = name;
    this.role = role;
  }

  // A simple function to return the class info
  getDeveloperInfo(): string {
    return `${this.name} is working as a ${this.role}.`;
  }

  
}

const developer = new Developer('Yasha', 'Frontend Developer');
console.log(developer.getDeveloperInfo());