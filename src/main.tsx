import React, { Component } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { I18nextProvider } from 'react-i18next';
import i18n from './domain/utils/I18nConfig.ts';
import { TransactionProvider } from './presentation/components/common/TransactionContext.tsx';

import "./index.css";

// Import the layouts
import RootLayout from './application/layouts/root-layout.tsx';
import App from "./App.tsx";
// import IndexPage from './pages/index';
// import { FAQPage } from './pages/faq';
// import ContactPage from './pages/contact';
// import NotFoundPage from './pages/404';
// import AdminLogin from './pages/admin/login';
// import AdminDashboard from './pages/admin/dashboard';
// import ProtectedRoute from './presentation/ProtectedRoute';
// import PricingPage from "./pages/pricing";
// import PrivacyPolicyPage from "./pages/privacyPolicy";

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
            { path: '/', element: <App /> },
            // { path: '/faq', element: <FAQPage /> },
            // { path: '/contact', element: <ContactPage /> },
            // { path: '/pricing', element: <PricingPage /> },
            // { path: '/admin/login', element: <AdminLogin /> },
            // { path: '/privacy-policy', element: <PrivacyPolicyPage /> },
            // {
            //   path: '/admin/dashboard',
            //   element: (
            //     <ProtectedRoute>
            //       <AdminDashboard />
            //     </ProtectedRoute>
            //   )
            // },
            // { path: '*', element: <NotFoundPage /> },
          ],
        },
      ]),
    };
  }

  render() {
    return (
      <React.StrictMode>
        <I18nextProvider i18n={i18n}>
          <React.Suspense fallback='Loading...'>
            <TransactionProvider>
              <RouterProvider router={this.state.router} />
            </TransactionProvider>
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
