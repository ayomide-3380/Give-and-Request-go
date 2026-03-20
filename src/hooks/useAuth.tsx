import { useState, useEffect, createContext, useContext } from "react";

// Mock User and Session interfaces
export interface User {
  id?: string;
  email?: string;
  fullName?: string;
  matricNumber?: string;
  faculty?: string;
  department?: string;
  phone?: string;
  bio?: string;
  profilePicture?: string;
  role?: "admin" | "user";
}

export interface Session {
  access_token: string;
  user: User;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (userData: User) => void;
  signOut: () => Promise<void>;
  updateUser: (userData: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  
  const [session, setSession] = useState<Session | null>(() => {
    const savedSession = localStorage.getItem('session');
    return savedSession ? JSON.parse(savedSession) : null;
  });
  
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, []);

  const signIn = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    const tokenSession = { access_token: 'valid-token', user: userData };
    setSession(tokenSession);
    localStorage.setItem('session', JSON.stringify(tokenSession));
  };

  const updateUser = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    if (session) {
      const tokenSession = { ...session, user: userData };
      setSession(tokenSession);
      localStorage.setItem('session', JSON.stringify(tokenSession));
    }
  };

  const signOut = async () => {
    try {
      setUser(null);
      setSession(null);
      localStorage.removeItem('user');
      localStorage.removeItem('session');
      window.location.href = '/auth';
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signIn, signOut, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};