import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth';
import { CreateUser, User } from '../models/user.model';

describe('AuthService', () => {
  let service: AuthService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(AuthService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
    localStorage.clear();
  });

  it('removes the saved token when logging out', () => {
    localStorage.setItem('todo_jwt_token', 'test-token');

    service.logout();

    expect(localStorage.getItem('todo_jwt_token')).toBeNull();
    expect(service.isAuthenticated()).toBe(false);
  });

  it('creates users through POST /user and returns the created user', () => {
    const newUser: CreateUser = {
      userFirstname: 'Ada',
      userSurname: 'Lovelace',
      userLogin: 'ada',
      userPassword: 'test-password',
    };
    const createdUser: User = {
      id: 'user-id',
      userFirstname: 'Ada',
      userSurname: 'Lovelace',
      userLogin: 'ada',
      isUserAdmin: false,
    };
    let response: User | undefined;

    service.registrar(newUser).subscribe((user) => {
      response = user;
    });

    const request = httpTestingController.expectOne('http://localhost:3000/user');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(newUser);
    request.flush(createdUser, { status: 201, statusText: 'Created' });
    expect(response).toEqual(createdUser);
  });
});
