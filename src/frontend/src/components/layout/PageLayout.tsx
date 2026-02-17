import { ReactNode } from 'react';
import TopNav from '../nav/TopNav';
import Footer from '../footer/Footer';

interface PageLayoutProps {
  children: ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="relative">
        {children}
      </main>
      <Footer />
    </div>
  );
}
