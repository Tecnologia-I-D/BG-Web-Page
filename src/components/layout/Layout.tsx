import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../ui/Navbar';
import Footer from '../ui/Footer';
import WhatsAppButton from '../ui/WhatsAppButton';
import Privacidad from '../privacidad/Privacidad';
import ScrollManager from './ScrollManager';
import RouteSeo from '../seo/RouteSeo';
import { SchemaFirma } from '../seo/Schema';

export default function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-dorado focus:px-4 focus:py-2 focus:font-bold focus:text-noche"
      >
        Saltar al contenido
      </a>
      <SchemaFirma />
      <ScrollManager />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Suspense fallback={<div className="min-h-screen bg-noche" />}>
          <RouteSeo />
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
      <Privacidad />
    </div>
  );
}
