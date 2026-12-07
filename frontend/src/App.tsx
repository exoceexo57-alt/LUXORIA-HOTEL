import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Toaster } from "sonner";
import "./App.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SmoothScroll } from "./components/SmoothScroll";
import HomePage from "./pages/HomePage";
import { AboutPage, RoomsPage, ServicesPage, GalleryPage, ContactPage } from "./pages/InnerPages";

const NotFound = () => (
  <section className="flex min-h-[80vh] flex-col items-center justify-center bg-night px-6 pt-32 text-center text-ivory" data-testid="not-found-page">
    <p className="eyebrow">Erreur 404</p>
    <h1 className="mt-4 font-serif text-5xl">Cette page s'est éclipsée.</h1>
    <Link to="/" className="btn-gold mt-10" data-testid="not-found-home-link">Retour à l'accueil</Link>
  </section>
);

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-gold focus:px-4 focus:py-2 focus:text-night">
        Aller au contenu
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/a-propos" element={<AboutPage />} />
          <Route path="/chambres" element={<RoomsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/galerie" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toaster position="bottom-right" toastOptions={{ style: { background: "#101D2B", color: "#F7F4EE", border: "1px solid rgba(197,164,109,.4)" } }} />
    </BrowserRouter>
  );
}
