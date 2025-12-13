import { apiClient } from '../client';
import { LoginCredentials, RegisterData, AuthResponse } from '../../services/authService';

export const authEndpoints = {
  login: (credentials: LoginCredentials) =>
    apiClient.post<AuthResponse>('/auth/login', credentials),

  register: (data: RegisterData) =>
    apiClient.post<AuthResponse>('/auth/register', data),

  logout: () =>
    apiClient.post<void>('/auth/logout'),
};

