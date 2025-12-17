// Example API client setup
// Replace with your actual API client (Axios, Fetch, Supabase, etc.)

import { log } from '@/utils/logger';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';

export const apiClient = {
  async get<T>(endpoint: string): Promise<{ data: T }> {
    log.debug('API GET request', { endpoint });
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // TODO: Add auth token if needed
        },
      });
      if (!response.ok) {
        log.error('API GET error', new Error(response.statusText), { endpoint, status: response.status });
        throw new Error(`API Error: ${response.statusText}`);
      }
      log.debug('API GET success', { endpoint });
      return { data: await response.json() };
    } catch (error) {
      log.error('API GET request failed', error, { endpoint });
      throw error;
    }
  },

  async post<T>(endpoint: string, data?: unknown): Promise<{ data: T }> {
    log.debug('API POST request', { endpoint });
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // TODO: Add auth token if needed
        },
        body: data ? JSON.stringify(data) : undefined,
      });
      if (!response.ok) {
        log.error('API POST error', new Error(response.statusText), { endpoint, status: response.status });
        throw new Error(`API Error: ${response.statusText}`);
      }
      log.debug('API POST success', { endpoint });
      return { data: await response.json() };
    } catch (error) {
      log.error('API POST request failed', error, { endpoint });
      throw error;
    }
  },

  async put<T>(endpoint: string, data?: unknown): Promise<{ data: T }> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        // TODO: Add auth token if needed
      },
      body: data ? JSON.stringify(data) : undefined,
    });
    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }
    return { data: await response.json() };
  },

  async delete<T>(endpoint: string): Promise<{ data: T }> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        // TODO: Add auth token if needed
      },
    });
    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }
    return { data: await response.json() };
  },
};

