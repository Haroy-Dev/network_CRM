import React, { createContext, useContext, useReducer, ReactNode, useEffect, useState } from 'react';
import { User, UserFormData, UserRole } from '../types/User';
import { supabase } from '../lib/supabase';

interface UserState {
  users: User[];
  nextUserId: number;
}

type UserAction =
  | { type: 'ADD_USER'; payload: User }
  | { type: 'UPDATE_USER'; payload: User }
  | { type: 'DELETE_USER'; payload: string }
  | { type: 'LOAD_USERS'; payload: User[] };

const initialState: UserState = {
  users: [],
  nextUserId: 1,
};

// 초기 사용자 데이터 (기본 어드민 계정)
const initialUsers: User[] = [
  {
    id: '00000001',
    username: 'admin',
    password: 'admin123',
    name: '관리자',
    phone: '010-0000-0000',
    role: '어드민',
    email: 'admin@example.com',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '00000002',
    username: 'user',
    password: 'user123',
    name: '일반사용자',
    phone: '010-0000-0001',
    role: '일반',
    email: 'user@example.com',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

function userReducer(state: UserState, action: UserAction): UserState {
  switch (action.type) {
    case 'ADD_USER':
      return {
        ...state,
        users: [...state.users, action.payload],
        nextUserId: state.nextUserId + 1,
      };
    case 'UPDATE_USER':
      return {
        ...state,
        users: state.users.map(user =>
          user.id === action.payload.id ? action.payload : user
        ),
      };
    case 'DELETE_USER':
      return {
        ...state,
        users: state.users.filter(user => user.id !== action.payload),
      };
    case 'LOAD_USERS':
      return {
        ...state,
        users: action.payload,
        nextUserId: action.payload.length > 0
          ? Math.max(...action.payload.map(u => parseInt(u.id, 10))) + 1
          : 1,
      };
    default:
      return state;
  }
}

interface UserContextType {
  state: UserState;
  addUser: (userData: UserFormData) => Promise<void>;
  updateUser: (id: string, userData: UserFormData) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
  getUserByUsername: (username: string) => User | undefined;
  getAllUsers: () => User[];
  isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// DB 스키마 변환 헬퍼 함수
function dbToUser(dbUser: any): User {
  return {
    id: dbUser.id,
    username: dbUser.username,
    password: dbUser.password,
    name: dbUser.name,
    phone: dbUser.phone,
    department: dbUser.department || undefined,
    role: dbUser.role,
    email: dbUser.email || undefined,
    createdAt: new Date(dbUser.created_at),
    updatedAt: new Date(dbUser.created_at), // users 테이블에 updated_at이 없으면 created_at 사용
  };
}

export function UserProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(userReducer, initialState);
  const [isLoading, setIsLoading] = useState(true);

  // 초기 로드: Supabase에서 사용자 데이터 불러오기
  useEffect(() => {
    const loadUsers = async () => {
      try {
        setIsLoading(true);
        
        const { data: users, error } = await supabase
          .from('users')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Error loading users:', error);
          // 에러 발생 시 초기 사용자 데이터 사용
          dispatch({ type: 'LOAD_USERS', payload: initialUsers });
          setIsLoading(false);
          return;
        }

        if (!users || users.length === 0) {
          // 사용자가 없으면 초기 사용자 데이터 추가
          const initialUsersToInsert = initialUsers.map(u => ({
            id: u.id,
            username: u.username,
            password: u.password,
            name: u.name,
            phone: u.phone,
            department: u.department || null,
            role: u.role,
            email: u.email || null,
            created_at: u.createdAt.toISOString(),
          }));

          const { error: insertError } = await supabase
            .from('users')
            .insert(initialUsersToInsert);

          if (insertError) {
            console.error('Error inserting initial users:', insertError);
          }

          dispatch({ type: 'LOAD_USERS', payload: initialUsers });
          setIsLoading(false);
          return;
        }

        const formattedUsers = users.map(dbToUser);
        dispatch({ type: 'LOAD_USERS', payload: formattedUsers });
      } catch (error) {
        console.error('Unexpected error loading users:', error);
        dispatch({ type: 'LOAD_USERS', payload: initialUsers });
      } finally {
        setIsLoading(false);
      }
    };

    loadUsers();
  }, []);

  const addUser = async (userData: UserFormData) => {
    try {
      const userId = state.nextUserId.toString().padStart(8, '0');
      const now = new Date().toISOString();

      const { error } = await supabase
        .from('users')
        .insert({
          id: userId,
          username: userData.username,
          password: userData.password,
          name: userData.name,
          phone: userData.phone,
          department: userData.department || null,
          role: userData.role,
          email: userData.email || null,
          created_at: now,
        });

      if (error) {
        console.error('Error adding user:', error);
        throw error;
      }

      // 로컬 상태 업데이트
      const newUser: User = {
        id: userId,
        ...userData,
        createdAt: new Date(now),
        updatedAt: new Date(now),
      };
      dispatch({ type: 'ADD_USER', payload: newUser });
    } catch (error) {
      console.error('Error in addUser:', error);
      throw error;
    }
  };

  const updateUser = async (id: string, userData: UserFormData) => {
    try {
      const existingUser = state.users.find(u => u.id === id);
      if (!existingUser) {
        throw new Error('User not found');
      }

      const { error } = await supabase
        .from('users')
        .update({
          username: userData.username,
          password: userData.password,
          name: userData.name,
          phone: userData.phone,
          department: userData.department || null,
          role: userData.role,
          email: userData.email || null,
        })
        .eq('id', id);

      if (error) {
        console.error('Error updating user:', error);
        throw error;
      }

      // 로컬 상태 업데이트
      const updatedUser: User = {
        id,
        ...userData,
        createdAt: existingUser.createdAt,
        updatedAt: new Date(),
      };
      dispatch({ type: 'UPDATE_USER', payload: updatedUser });
    } catch (error) {
      console.error('Error in updateUser:', error);
      throw error;
    }
  };

  const deleteUser = async (id: string) => {
    try {
      const { error } = await supabase
        .from('users')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting user:', error);
        throw error;
      }

      // 로컬 상태 업데이트
      dispatch({ type: 'DELETE_USER', payload: id });
    } catch (error) {
      console.error('Error in deleteUser:', error);
      throw error;
    }
  };

  const getUserByUsername = (username: string): User | undefined => {
    return state.users.find(user => user.username === username);
  };

  const getAllUsers = (): User[] => {
    return state.users;
  };

  return (
    <UserContext.Provider
      value={{
        state,
        addUser,
        updateUser,
        deleteUser,
        getUserByUsername,
        getAllUsers,
        isLoading,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUsers() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
}

