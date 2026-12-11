import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Breeders from './components/Breeders';
import ForSale, { SaleCategoryPage } from './components/ForSale';
import { saleCategoryById } from './services/saleCategories';
import Visit from './components/Visit';
import Contact from './components/Contact';
import RanchAI from './components/RanchAI';
import LandingPagesIndex from './components/LandingPagesIndex';
import PageMeta from './components/PageMeta';
import { Analytics } from '@vercel/analytics/react';
import ContactPage from './components/ContactPage';

// SEO Landing Pages
import {
  ChocolateFallowDeerForSaleTexas,
  ChocolateFallowDeerBreedersTexas,
  FallowDeerBreedingStockTexas,
  FallowDeerForHuntingRanchesTexas,
  ChocolateFallowBucksForSale,
  ChocolateFallowDoesForSale,
  SouthTexasFallowDeerRanch,
  FallowDeerGeneticsTexas,
  BuyFallowDeerTexas,
  TexasExoticDeerBreeders,
  FallowDeerYearlingsForSaleTexas,
  BreederBucksFallowDeerTexas,
  ChocolateFallowDeerFloresvilleTX,
  FallowDeerStockingTexasRanches,
  QualityFallowDeerBloodlinesTexas,
} from './components/landing';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  React.useEffect(() => {
    if (hash) {
      // Let the page render, then bring the named section (e.g. a buck) into view.
      const id = decodeURIComponent(hash.slice(1));
      const t = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90 });
      }, 50);
      return () => window.clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

// /sale/breeder-bucks, /sale/bred-does, ...; anything unknown goes to /sale.
const SaleCategoryRoute = () => {
  const { category } = useParams();
  const c = saleCategoryById(category ?? '');
  return c ? <SaleCategoryPage key={c.id} category={c} /> : <Navigate to="/sale" replace />;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <PageMeta />
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
        <Navigation />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/about" element={<About />} />
            <Route path="/breeders" element={<Breeders />} />
            {/* The Herd became Our Breeders; keep old links working. */}
            <Route path="/herd" element={<Navigate to="/breeders" replace />} />
            <Route path="/sale" element={<ForSale />} />
            <Route path="/sale/:category" element={<SaleCategoryRoute />} />
            <Route path="/visit" element={<Visit />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* SEO Landing Pages */}
            <Route path="/chocolate-fallow-deer-for-sale-texas" element={<ChocolateFallowDeerForSaleTexas />} />
            <Route path="/chocolate-fallow-deer-breeders-texas" element={<ChocolateFallowDeerBreedersTexas />} />
            <Route path="/fallow-deer-breeding-stock-texas" element={<FallowDeerBreedingStockTexas />} />
            <Route path="/fallow-deer-for-hunting-ranches-texas" element={<FallowDeerForHuntingRanchesTexas />} />
            <Route path="/chocolate-fallow-bucks-for-sale" element={<ChocolateFallowBucksForSale />} />
            <Route path="/chocolate-fallow-does-for-sale" element={<ChocolateFallowDoesForSale />} />
            <Route path="/south-texas-fallow-deer-ranch" element={<SouthTexasFallowDeerRanch />} />
            <Route path="/fallow-deer-genetics-texas" element={<FallowDeerGeneticsTexas />} />
            <Route path="/buy-fallow-deer-texas" element={<BuyFallowDeerTexas />} />
            <Route path="/texas-exotic-deer-breeders" element={<TexasExoticDeerBreeders />} />
            <Route path="/fallow-deer-yearlings-for-sale-texas" element={<FallowDeerYearlingsForSaleTexas />} />
            <Route path="/breeder-bucks-fallow-deer-texas" element={<BreederBucksFallowDeerTexas />} />
            <Route path="/chocolate-fallow-deer-floresville-tx" element={<ChocolateFallowDeerFloresvilleTX />} />
            <Route path="/fallow-deer-stocking-texas-ranches" element={<FallowDeerStockingTexasRanches />} />
            <Route path="/quality-fallow-deer-bloodlines-texas" element={<QualityFallowDeerBloodlinesTexas />} />
            <Route path="/sitemap" element={<LandingPagesIndex />} />
          </Routes>
        </main>
        <Contact />
        <RanchAI />
        <Analytics />
      </div>
    </Router>
  );
};

export default App;