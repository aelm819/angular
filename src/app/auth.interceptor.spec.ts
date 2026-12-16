import {
  provideHttpClient,
  withInterceptors,
  HttpClient,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  let http: HttpClient;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });

    http = TestBed.inject(HttpClient);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
    localStorage.clear();
  });

  it('adds the stored token to requests sent to the API', () => {
    localStorage.setItem('todo_jwt_token', 'test-token');

    http.get('http://localhost:3000/tasks').subscribe();

    const request = httpTestingController.expectOne(
      'http://localhost:3000/tasks',
    );
    expect(request.request.headers.get('Authorization')).toBe(
      'Bearer test-token',
    );
    request.flush([]);
  });

  it('does not add an authorization header when there is no token', () => {
    http.get('http://localhost:3000/tasks').subscribe();

    const request = httpTestingController.expectOne(
      'http://localhost:3000/tasks',
    );
    expect(request.request.headers.has('Authorization')).toBe(false);
    request.flush([]);
  });
});
