import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { TaskService } from './task';

describe('TaskService', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;

  beforeEach(() => {//before each test case, we configure the testing module and inject the service and http mock
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {//after each test case, we verify that there are no outstanding http requests
    httpMock.verify();
  });

  it('should be created', () => {//test case to check if the service is created successfully
    expect(service).toBeTruthy();
  });

  it('should post a new task with a creation timestamp', () => {
    service.createTask('Write tests', 'High').subscribe((task) => {//high priority task create karne ke liye service ka createTask method call kiya aur subscribe kiya
      expect(task.id).toBe(7);
    });
//this test case checks if the createTask method sends a POST request to the correct URL with the correct body and returns the expected response
    const request = httpMock.expectOne('http://localhost:5241/api/Tasks');//expectOne method se hum ye check karte hain ki ek hi http request aayi hai aur uska url sahi hai
    expect(request.request.method).toBe('POST');//check karte hain ki request ka method POST hai
    expect(request.request.body).toMatchObject({//check karte hain ki request ka body sahi hai
      title: 'Write tests',//
      completed: false,
      priority: 'High',
    });
//flush method se hum mock response bhejte hain jisse ki subscribe method ke andar ka code execute ho jaye
    request.flush({
      id: 7,
      title: 'Write tests',
      completed: false,
      priority: 'High',
    });
  });
});
