import { AppUser } from '../types';

const USERS_KEY = 'hospital_quality_users';
const CURRENT_USER_KEY = 'hospital_quality_current_user';

// Seed some initial users if none exist
const seedUsers = () => {
  const usersStr = localStorage.getItem(USERS_KEY);
  if (!usersStr) {
    const initialUsers: AppUser[] = [
      {
        uid: 'u-1',
        email: 'admin@hospital.gov.vn',
        phone: '0901234567',
        password: 'password123',
        displayName: 'Ban Giám Đốc',
        role: 'leader',
        department: 'Ban Giám đốc',
      },
      {
        uid: 'u-2',
        email: 'kham_benh@hospital.gov.vn',
        phone: '0907654321',
        password: 'password123',
        displayName: 'Trưởng Khoa Khám bệnh',
        role: 'department_head',
        department: 'Khoa Khám bệnh',
      }
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(initialUsers));
  }
};

export const getAllUsers = (): AppUser[] => {
  seedUsers();
  const usersStr = localStorage.getItem(USERS_KEY);
  if (usersStr) {
    try {
      return JSON.parse(usersStr);
    } catch {
      return [];
    }
  }
  return [];
};

export const getSavedUser = (): AppUser | null => {
  const userStr = localStorage.getItem(CURRENT_USER_KEY);
  if (userStr) {
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  }
  return null;
};

export const setSavedUser = (user: AppUser | null) => {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};

export const registerUser = (user: AppUser): boolean => {
  const users = getAllUsers();
  const exists = users.find(u => (user.email && u.email === user.email) || (user.phone && u.phone === user.phone));
  if (exists) return false;
  
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return true;
};
