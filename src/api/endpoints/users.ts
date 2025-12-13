import { apiClient } from '../client';
import { User } from '../../services/userService';

export const userEndpoints = {
  getCurrentUser: () =>
    apiClient.get<User>('/users/me'),

  updateUser: (userId: string, data: Partial<User>) =>
    apiClient.put<User>(`/users/${userId}`, data),
};

