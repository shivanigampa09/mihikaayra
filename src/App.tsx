import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QuoteProvider } from './context/QuoteContext';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { FloatingButtons } from './components/layout/FloatingButtons';
import { QuoteModal } from './components/forms/QuoteModal';
import { SearchModal } from './components/forms/SearchModal';
import { AuthModal } from './components/forms/AuthModal';
import { Home } from './pages/Home';

const lazyNamed = (
  loader: () => Promise<Record<string, React.ComponentType>>,
  exportName: string
) => lazy(() => loader().then((mod) => ({ default: mod[exportName] })));

const About = lazyNamed(() => import('./pages/About'), 'About');
const Features = lazyNamed(() => import('./pages/Features'), 'Features');
const Benefits = lazyNamed(() => import('./pages/Benefits'), 'Benefits');
const Products = lazyNamed(() => import('./pages/Products'), 'Products');
const ProductDetails = lazyNamed(() => import('./pages/ProductDetails'), 'ProductDetails');
const PicklesPage = lazyNamed(() => import('./pages/PicklesPage'), 'PicklesPage');
const SweetsAndSnacksPage = lazyNamed(() => import('./pages/SweetsAndSnacksPage'), 'SweetsAndSnacksPage');
const MilletsPage = lazyNamed(() => import('./pages/MilletsPage'), 'MilletsPage');
const PodiesPage = lazyNamed(() => import('./pages/PodiesPage'), 'PodiesPage');
const JuteBagsPage = lazyNamed(() => import('./pages/JuteBagsPage'), 'JuteBagsPage');
const HoneyPage = lazyNamed(() => import('./pages/HoneyPage'), 'HoneyPage');
const FishesPage = lazyNamed(() => import('./pages/FishesPage'), 'FishesPage');
const DryFruitsPage = lazyNamed(() => import('./pages/DryFruitsPage'), 'DryFruitsPage');
const CosmeticsPage = lazyNamed(() => import('./pages/CosmeticsPage'), 'CosmeticsPage');
const HandcraftsPage = lazyNamed(() => import('./pages/HandcraftsPage'), 'HandcraftsPage');
const FabricsPage = lazyNamed(() => import('./pages/FabricsPage'), 'FabricsPage');
const GamingPage = lazyNamed(() => import('./pages/GamingPage'), 'GamingPage');
const InteriorsPage = lazyNamed(() => import('./pages/InteriorsPage'), 'InteriorsPage');
const AutomobilesPage = lazyNamed(() => import('./pages/AutomobilesPage'), 'AutomobilesPage');
const IndustrialPage = lazyNamed(() => import('./pages/IndustrialPage'), 'IndustrialPage');
const MedicalMaterialsPage = lazyNamed(() => import('./pages/MedicalMaterialsPage'), 'MedicalMaterialsPage');
const EngineeringMaterialsPage = lazyNamed(() => import('./pages/EngineeringMaterialsPage'), 'EngineeringMaterialsPage');
const Services = lazyNamed(() => import('./pages/Services'), 'Services');
const ImportServices = lazyNamed(() => import('./pages/ImportServices'), 'ImportServices');
const ExportServices = lazyNamed(() => import('./pages/ExportServices'), 'ExportServices');
const Gallery = lazyNamed(() => import('./pages/Gallery'), 'Gallery');
const Contact = lazyNamed(() => import('./pages/Contact'), 'Contact');
const PrivacyPolicy = lazyNamed(() => import('./pages/PrivacyPolicy'), 'PrivacyPolicy');
const RefundPolicy = lazyNamed(() => import('./pages/RefundPolicy'), 'RefundPolicy');
const Disclaimer = lazyNamed(() => import('./pages/Disclaimer'), 'Disclaimer');
const NotFound = lazyNamed(() => import('./pages/NotFound'), 'NotFound');

const RouteFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#031322]/5">
    <div className="w-8 h-8 border-4 border-[#0D3B66] border-t-[#D4AF37] rounded-full animate-spin" />
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <QuoteProvider>
        <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-[#0077B6] selection:text-white">
          
          {/* Sticky Main Navbar */}
          <Navbar />

          {/* Routed Content */}
          <main className="flex-1">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/features" element={<Features />} />
              <Route path="/benefits" element={<Benefits />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/pickles" element={<PicklesPage />} />
              <Route path="/sweets" element={<SweetsAndSnacksPage />} />
              <Route path="/snacks" element={<SweetsAndSnacksPage />} />
              <Route path="/sweets-and-snacks" element={<SweetsAndSnacksPage />} />
              <Route path="/millets" element={<MilletsPage />} />
              <Route path="/podies" element={<PodiesPage />} />
              <Route path="/powders" element={<PodiesPage />} />
              <Route path="/jute-bags" element={<JuteBagsPage />} />
              <Route path="/jug-bags" element={<JuteBagsPage />} />
              <Route path="/honey" element={<HoneyPage />} />
              <Route path="/fishes" element={<FishesPage />} />
              <Route path="/sea-food" element={<FishesPage />} />
              <Route path="/dry-fruits" element={<DryFruitsPage />} />
              <Route path="/cosmetics" element={<CosmeticsPage />} />
              <Route path="/handcraft" element={<HandcraftsPage />} />
              <Route path="/handcrafts" element={<HandcraftsPage />} />
              <Route path="/fabrics" element={<FabricsPage />} />
              <Route path="/textiles" element={<FabricsPage />} />
              <Route path="/gaming" element={<GamingPage />} />
              <Route path="/gaming-products" element={<GamingPage />} />
              <Route path="/interiors" element={<InteriorsPage />} />
              <Route path="/home-interiors" element={<InteriorsPage />} />
              <Route path="/home-and-commercial-interiors" element={<InteriorsPage />} />
              <Route path="/automobiles" element={<AutomobilesPage />} />
              <Route path="/industrial" element={<IndustrialPage />} />
              <Route path="/medical-materials" element={<MedicalMaterialsPage />} />
              <Route path="/medical" element={<MedicalMaterialsPage />} />
              <Route path="/engineering-materials" element={<EngineeringMaterialsPage />} />
              <Route path="/engineering" element={<EngineeringMaterialsPage />} />
              <Route path="/services" element={<Services />} />
              <Route path="/import" element={<ImportServices />} />
              <Route path="/imports" element={<ImportServices />} />
              <Route path="/import-services" element={<ImportServices />} />
              <Route path="/export" element={<ExportServices />} />
              <Route path="/exports" element={<ExportServices />} />
              <Route path="/export-services" element={<ExportServices />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/refund" element={<RefundPolicy />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>

          {/* Footer */}
          <Footer />

          {/* Floating Action Buttons */}
          <FloatingButtons />

          {/* Modal Overlays */}
          <QuoteModal />
          <SearchModal />
          <AuthModal />

        </div>
      </Router>
    </QuoteProvider>
  </AuthProvider>
);
}
