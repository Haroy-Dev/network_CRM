import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types/User';
import { useUsers } from './UserContext';

interface AuthUser {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  email?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// AuthProvider 내부에서 UserContext를 사용할 수 없으므로, 별도 컴포넌트로 분리
function AuthProviderInner({ children }: { children: ReactNode }) {
  const { getUserByUsername } = useUsers();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 페이지 로드 시 자동 로그인 확인
  useEffect(() => {
    const checkAutoLogin = () => {
      const savedUser = localStorage.getItem('authUser');
      const expiryTime = localStorage.getItem('authExpiry');
      
      if (savedUser && expiryTime) {
        const expiry = parseInt(expiryTime, 10);
        const now = Date.now();
        
        // 만료 시간이 지나지 않았으면 자동 로그인
        if (now < expiry) {
          setUser(JSON.parse(savedUser));
        } else {
          // 만료되었으면 로그아웃 처리
          localStorage.removeItem('authUser');
          localStorage.removeItem('authExpiry');
        }
      }
      setIsLoading(false);
    };

    checkAutoLogin();
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    // UserContext에서 사용자 정보 가져오기
    const foundUser = getUserByUsername(username);

    if (foundUser && foundUser.password === password) {
      const authUser: AuthUser = {
        id: foundUser.id,
        username: foundUser.username,
        name: foundUser.name,
        role: foundUser.role,
        email: foundUser.email,
      };
      setUser(authUser);
      
      // 사용자 정보 저장
      localStorage.setItem('authUser', JSON.stringify(authUser));
      
      // 만료 시간 저장 (24시간 후)
      const expiryTime = Date.now() + (24 * 60 * 60 * 1000); // 24시간을 밀리초로 변환
      localStorage.setItem('authExpiry', expiryTime.toString());
      
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authUser');
    localStorage.removeItem('authExpiry');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        isAdmin: user?.role === '어드민',
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  return <AuthProviderInner>{children}</AuthProviderInner>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

