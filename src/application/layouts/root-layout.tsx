import { Outlet } from 'react-router-dom';
import { LanguageProvider } from '../../presentation/components/common/LanguageProvider';
import ScrollToTopButton from '../../presentation/components/common/ScrollToTopButton';
import { Header } from '../../presentation/components/layout/Header';
import { Footer } from '../../presentation/components/layout/Footer';

/**
 * A root layout component that handles the main layout structure.
 *
 * @returns The JSX for the root layout.
 */
export default function RootLayout(): JSX.Element {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Outlet />
        </main>
        <ScrollToTopButton />
        <Footer />
      </div>
    </LanguageProvider>
  );
}