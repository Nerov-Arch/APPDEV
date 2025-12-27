import { MOCK_USERS, MockUser, DEFAULT_USER_ID } from '../data/mockData';

// Mock user service — replace with MySQL calls later
class UserService {
  private users: MockUser[] = [...MOCK_USERS];
  private currentUserId: number = DEFAULT_USER_ID;

  getCurrentUser(): MockUser {
    const user = this.users.find(u => u.id === this.currentUserId);
    return user || this.users[0];
  }

  updateUser(userId: number, updates: Partial<MockUser>): void {
    const userIndex = this.users.findIndex(u => u.id === userId);
    if (userIndex >= 0) {
      this.users[userIndex] = { ...this.users[userIndex], ...updates };
    }
  }

  setCurrentUser(userId: number): void {
    this.currentUserId = userId;
  }

  getAllUsers(): MockUser[] {
    return this.users;
  }
}

export const userService = new UserService();
