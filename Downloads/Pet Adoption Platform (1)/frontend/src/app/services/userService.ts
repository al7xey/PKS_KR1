import { getJSON } from './fetch';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'seller' | 'user';
  avatar?: string;
  phone?: string;
  status?: string;
  registeredAt?: string;
}

export const userService = {
  // Get single user by ID
  async getUser(id: string): Promise<User> {
    const response = await getJSON(`/api/users/${id}`);
    if (!response.ok) throw new Error(`Failed to fetch user ${id}`);
    return response.json();
  },

  // Get all users
  async getUsers(): Promise<User[]> {
    const response = await getJSON('/api/users');
    if (!response.ok) throw new Error(`Failed to fetch users`);
    return response.json();
  },
};
