export interface User {
  id: string;
  userFirstname: string;
  userSurname: string;
  userLogin: string;
  isUserAdmin: boolean;
}

export interface CreateUser {
  userFirstname: string;
  userSurname: string;
  userLogin: string;
  userPassword: string;
}
