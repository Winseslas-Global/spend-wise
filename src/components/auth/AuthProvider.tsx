import React, { useEffect, useState } from 'react';
import { AuthContext, AppUser, DbUser, Role } from './useAuth';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkSession = () => {
      setIsLoading(true);
      try {
        const savedUser = localStorage.getItem('spend-wise-user');
        if (savedUser) {
          const userData: AppUser = JSON.parse(savedUser);
          setUser(userData);
        }
      } catch (error) {
        console.error('Erreur lors de la vérification de session:', error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    checkSession();
  }, []);

  const signIn = async (email: string, password: string) => {
    console.log('Attempting to sign in with:', { email, password });
    try {
      // 1. Récupérer l'utilisateur par email
      const userResponse = await fetch(`http://localhost:3001/users?email=${email}`);
      const users: DbUser[] = await userResponse.json();
      const foundUser = users[0];
      console.log('Found user:', foundUser);

      if (foundUser && foundUser.password === password) {
        // 2. Récupérer le rôle de l'utilisateur
        const roleResponse = await fetch(`http://localhost:3001/roles/${foundUser.roleId}`);
        const userRole: Role = await roleResponse.json();
        console.log('User role:', userRole);

        if (!userRole) {
          throw new Error("Rôle de l'utilisateur non trouvé.");
        }

        // 3. Créer l'objet utilisateur pour l'application
        const appUser: AppUser = {
          id: foundUser.id,
          email: foundUser.email,
          name: foundUser.name,
          role: userRole.name,
        };
        console.log('App user object:', appUser);

        setUser(appUser);
        localStorage.setItem('spend-wise-user', JSON.stringify(appUser));
        return appUser;
      } else {
        console.log('Sign-in failed: incorrect email or password');
        throw new Error("L'email ou le mot de passe est incorrect.");
      }
    } catch (error) {
      console.error('Erreur de connexion:', error);
      throw error;
    }
  };

  const signUp = async (email: string, password: string, name: string) => {
    try {
      const response = await fetch(`http://localhost:3000/users?email=${email}`);
      const existingUsers: DbUser[] = await response.json();

      if (existingUsers.length > 0) {
        throw new Error('Un utilisateur avec cet email existe déjà.');
      }

      const newUser = {
        name,
        email,
        password,
        roleId: 1, // Rôle 'User' par défaut
      };

      const addUserResponse = await fetch('http://localhost:3000/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser),
      });

      const createdDbUser: DbUser = await addUserResponse.json();
      
      // Après création, on peuple l'objet AppUser complet
      const appUser: AppUser = {
          id: createdDbUser.id,
          email: createdDbUser.email,
          name: createdDbUser.name,
          role: 'User', // On sait que c'est le rôle par défaut
      };

      setUser(appUser);
      localStorage.setItem('spend-wise-user', JSON.stringify(appUser));

    } catch (error) {
      console.error("Erreur d'inscription:", error);
      throw error;
    }
  };

  const signOut = async () => {
    setUser(null);
    localStorage.removeItem('spend-wise-user');
  };


  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

