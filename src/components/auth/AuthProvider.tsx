/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { createContext, useContext, useEffect, useState } from 'react';


interface User {
  id: string;
  email: string;
  name?: string;
}

interface Session {
  user: User;
  session: {
    id: string;
    userId: string;
    expiresAt: Date;
  };
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simuler une vérification de session pour le développement
    const checkSession = async () => {
      try {
        // Pour le moment, on simule qu'il n'y a pas de session
        const savedUser = localStorage.getItem('demo-user');
        if (savedUser) {
          const userData = JSON.parse(savedUser);
          setUser(userData);
          setSession({
            user: userData,
            session: {
              id: 'demo-session',
              userId: userData.id,
              expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
            }
          });
        }
      } catch (error) {
        console.error('Erreur lors de la vérification de session:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      // Simulation de connexion pour le développement
      const userData = {
        id: 'demo-user-id',
        email,
        name: email.split('@')[0]
      };
      
      setUser(userData);
      setSession({
        user: userData,
        session: {
          id: 'demo-session',
          userId: userData.id,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        }
      });
      
      localStorage.setItem('demo-user', JSON.stringify(userData));
    } catch (error) {
      console.error('Erreur de connexion:', error);
      throw error;
    }
  };

  const signUp = async (email: string, _password: string, name: string) => {
    try {
      // Simulation d'inscription pour le développement
      const userData = {
        id: 'demo-user-id',
        email,
        name
      };
      
      setUser(userData);
      setSession({
        user: userData,
        session: {
          id: 'demo-session',
          userId: userData.id,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        }
      });
      
      localStorage.setItem('demo-user', JSON.stringify(userData));
    } catch (error) {
      console.error('Erreur d\'inscription:', error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      setUser(null);
      setSession(null);
      localStorage.removeItem('demo-user');
    } catch (error) {
      console.error('Erreur de déconnexion:', error);
      throw error;
    }
  };

  const signInWithGoogle = async () => {
    try {
      // Simulation de connexion Google pour le développement
      const userData = {
        id: 'demo-google-user',
        email: 'demo@google.com',
        name: 'Demo Google User'
      };
      
      setUser(userData);
      setSession({
        user: userData,
        session: {
          id: 'demo-session',
          userId: userData.id,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        }
      });
      
      localStorage.setItem('demo-user', JSON.stringify(userData));
    } catch (error) {
      console.error('Erreur de connexion Google:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        isLoading,
        signIn,
        signUp,
        signOut,
        signInWithGoogle,
      }}
    >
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
