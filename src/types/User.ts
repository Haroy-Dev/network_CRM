export type UserRole = '어드민' | '일반';

export interface User {
  id: string;
  username: string;
  password: string;
  name: string;
  phone: string;
  department?: string; // 소속 (선택사항)
  role: UserRole;
  email?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserFormData {
  username: string;
  password: string;
  name: string;
  phone: string;
  department?: string;
  role: UserRole;
  email?: string;
}

