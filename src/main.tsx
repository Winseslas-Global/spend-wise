import React, { Component } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { I18nextProvider } from 'react-i18next';
import i18n from './domain/utils/I18nConfig.ts';
import { TransactionProvider } from './presentation/components/common/TransactionContext.tsx';
import { AuthProvider } from './components/auth/AuthProvider.tsx';
import { ProtectedRoute } from './components/auth/ProtectedRoute.tsx';

import "./index.css";

// Import the layouts
import RootLayout from './application/layouts/root-layout.tsx';
import App from "./App.tsx";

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