import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth, UserRole } from '../components/auth/AuthProvider';

interface RoleBasedRouteProps {
  requiredRole: UserRole;
  children: React.ReactNode;
}

const RoleBasedRoute: React.FC<RoleBasedRouteProps> = ({ requiredRole, children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    // Afficher un loader pendant la vérification de l'authentification
    return <div>Chargement...</div>;
  }

  if (!user) {
    // Rediriger vers la page de connexion si l'utilisateur n'est pas connecté
    return <Navigate to="/login" replace />;
  }

  if (user.role !== requiredRole) {
    // Rediriger vers le tableau de bord principal si le rôle n'est pas le bon
    // On pourrait aussi afficher une page "Accès non autorisé"
    return <Navigate to="/" replace />;
  }

  // Si l'utilisateur a le bon rôle, afficher le contenu protégé
  return <>{children}</>;
};

export default RoleBasedRoute;
