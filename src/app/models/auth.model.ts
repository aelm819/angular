export interface LoginRequest {
  userLogin: string;
  userPassword: string;
}

export interface AuthResponse {
  access_token: string;
}
