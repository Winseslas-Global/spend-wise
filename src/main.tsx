import React, { Component } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { I18nextProvider } from 'react-i18next';
import i18n from './domain/utils/I18nConfig.ts';
import { TransactionProvider } from './presentation/components/common/TransactionContext.tsx';
import { AuthProvider } from './components/auth/AuthProvider.tsx';
import { ProtectedRoute } from './components/auth/ProtectedRoute.tsx';
import RoleBasedRoute from "./presentation/RoleBasedRoute.tsx"; // Ajout de l'import

import "./index.css";

// Import pages and layouts
import RootLayout from './application/layouts/root-layout.tsx';
import App from "./App.tsx";
import { AuthPage } from "./components/auth/AuthPage.tsx"; // Ajout de l'import
import AdminDashboard from "./presentation/pages/AdminDashboard.tsx"; // Ajout de l'import

type RootComponentProps = object

interface RootComponentState {
  router: ReturnType<typeof createBrowserRouter>;
}

class RootComponent extends Component<RootComponentProps, RootComponentState> {
  constructor(props: RootComponentProps) {
    super(props);

    this.state = {
      router: createBrowserRouter([
        {
          element: <RootLayout />,
          children: [
            {
              path: '/',
              element: (
                <ProtectedRoute>
                  <App />
                </ProtectedRoute>
              )
            },
            {
              path: '/login',
              element: <AuthPage />
            },
            {
              path: '/admin',
              element: (
                <RoleBasedRoute requiredRole={'Super User'}>
                  <AdminDashboard />
                </RoleBasedRoute>
              )
            }
          ],
        },
      ]),
    };
  }

  render() {
    return (
      <React.StrictMode>
        <I18nextProvider i18n={i18n}>
          <React.Suspense fallback={
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
            </div>
          }>
            <AuthProvider>
              <TransactionProvider>
                <RouterProvider router={this.state.router} />
              </TransactionProvider>
            </AuthProvider>
          </React.Suspense>
        </I18nextProvider>
      </React.StrictMode>
    );
  }
}

const rootElement = document.getElementById("root");
if (rootElement) {
  createRoot(rootElement).render(<RootComponent />);
}