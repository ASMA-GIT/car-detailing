import { apiClient } from '../api/client';

export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const userService = {
  async getCurrentUser(): Promise<User> {
    // TODO: Implement actual API call
    const response = await apiClient.get('/users/me');
    return response.data;
  },

  async updateUser(userId: string, data: Partial<User>): Promise<User> {
    // TODO: Implement actual API call
    const response = await apiClient.put(`/users/${userId}`, data);
    return response.data;
  },
};

