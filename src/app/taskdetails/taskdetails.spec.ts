import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Taskdetails } from './taskdetails';

describe('Taskdetails', () => {
  let component: Taskdetails;
  let fixture: ComponentFixture<Taskdetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Taskdetails],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(Taskdetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
