import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import CompaniesPage from './pages/CompaniesPage.jsx';
import ZilovaPage from './pages/ZilovaPage.jsx';
import OrenolPage from './pages/OrenolPage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import ServiceDetailPage from './pages/ServiceDetailPage.jsx';
import SustainabilityPage from './pages/SustainabilityPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPage.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#17212F]">
      <ScrollToTop />
      <Navbar hasHeroOverlay={true} />
      <main className="flex-1" key={pathname}>
        <div className="page-transition">
          <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/companies" element={<CompaniesPage />} />
          <Route path="/companies/zilova" element={<ZilovaPage />} />
          <Route path="/companies/orenol" element={<OrenolPage />} />
          <Route path="/orenol" element={<OrenolPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/sustainability" element={<SustainabilityPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
