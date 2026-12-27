import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Cada página es un chunk independiente (code-splitting por ruta).
const Home = lazy(() => import('./pages/Home'));
const Areas = lazy(() => import('./pages/Areas'));
const AreaPage = lazy(() => import('./pages/Area'));
const Situaciones = lazy(() => import('./pages/Situaciones'));
const SituacionPage = lazy(() => import('./pages/Situacion'));
const Blog = lazy(() => import('./pages/Blog'));
const ArticuloPage = lazy(() => import('./pages/Articulo'));
const Membresias = lazy(() => import('./pages/Membresias'));
const MembresiaPage = lazy(() => import('./pages/Membresia'));
const Firma = lazy(() => import('./pages/Firma'));
const Equipo = lazy(() => import('./pages/Equipo'));
const Contacto = lazy(() => import('./pages/Contacto'));
const PoliticaDatos = lazy(() => import('./pages/PoliticaDatos'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/areas" element={<Areas />} />
        {/* Todas las áreas montan el mismo componente; el área sale de la URL. */}
        <Route path="/areas/:slug" element={<AreaPage />} />
        <Route path="/situaciones" element={<Situaciones />} />
        <Route path="/situaciones/:slug" element={<SituacionPage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<ArticuloPage />} />
        <Route path="/membresias" element={<Membresias />} />
        <Route path="/membresias/:slug" element={<MembresiaPage />} />
        <Route path="/firma" element={<Firma />} />
        <Route path="/equipo" element={<Equipo />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/politica-de-datos" element={<PoliticaDatos />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
