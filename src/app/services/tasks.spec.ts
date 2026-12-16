import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Task } from '../models/task.model';
import { TasksService } from './tasks';

describe('TasksService', () => {
  let service: TasksService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(TasksService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('loads tasks from GET /tasks', () => {
    const tasks: Task[] = [
      {
        idTask: 'task-1',
        descriptionTask: 'Probar el interceptor',
        completedTask: false,
        idUser: 'user-1',
      },
    ];
    let response: Task[] | undefined;

    service.getTasks().subscribe((result) => {
      response = result;
    });

    const request = httpTestingController.expectOne(
      'http://localhost:3000/tasks',
    );
    expect(request.request.method).toBe('GET');
    request.flush(tasks);
    expect(response).toEqual(tasks);
  });
});
