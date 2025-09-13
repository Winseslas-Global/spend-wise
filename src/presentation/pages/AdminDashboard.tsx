import React from 'react';

const AdminDashboard: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Tableau de Bord Administrateur</h1>
      <p>Bienvenue, SuperUser !</p>
      <div className="mt-6 p-4 border border-dashed border-gray-300 rounded-lg">
        <h2 className="text-xl font-semibold">Fonctionnalités exclusives</h2>
        <p className="mt-2 text-gray-600">
          C'est ici que vous pourrez gérer les utilisateurs, voir les statistiques globales et effectuer d'autres tâches d'administration.
        </p>
      </div>
    </div>
  );
};

export default AdminDashboard;
