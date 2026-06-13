import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { LanguageProvider } from './contexts/LanguageContext';

import LayoutWrapper from './components/LayoutWrapper';

// Lazy load pages for performance
const Home = React.lazy(() => import('./pages/Home'));
const Services = React.lazy(() => import('./pages/Services'));
const Ecosystem = React.lazy(() => import('./pages/Ecosystem'));
const Insights = React.lazy(() => import('./pages/Insights'));
const About = React.lazy(() => import('./pages/About'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Engine = React.lazy(() => import('./pages/Engine'));
const Results = React.lazy(() => import('./pages/Results'));
const OurWork = React.lazy(() => import('./pages/OurWork'));
const ClientPortal = React.lazy(() => import('./pages/ClientPortal'));
const Careers = React.lazy(() => import('./pages/Careers'));
const Apply = React.lazy(() => import('./pages/Apply'));
const FAQ = React.lazy(() => import('./pages/FAQ'));
const BuildMine = React.lazy(() => import('./pages/BuildMine'));
const SprintDiscovery = React.lazy(() => import('./pages/SprintDiscovery'));
const Build = React.lazy(() => import('./pages/Build'));
const Magnet = React.lazy(() => import('./pages/Magnet'));
const Blueprint = React.lazy(() => import('./pages/Blueprint'));
const Privacy = React.lazy(() => import('./pages/Privacy'));
const Terms = React.lazy(() => import('./pages/Terms'));

// Loading component
const Loading = () => (
  <div className="min-h-screen bg-slate-950 flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-[#FF1493] border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    <LanguageProvider>
      <Router>
        <LayoutWrapper>
          <React.Suspense fallback={<Loading />}>
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/ecosystem" element={<Ecosystem />} />
                <Route path="/insights" element={<Insights />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/engine" element={<Results />} />
                <Route path="/results" element={<Results />} />
                <Route path="/nxlbyldr" element={<Results />} />
                <Route path="/our-work" element={<OurWork />} />
                <Route path="/portal" element={<ClientPortal />} />
                <Route path="/blueprint" element={<Blueprint />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/apply" element={<Apply />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/build" element={<Build />} />
                <Route path="/magnet" element={<Magnet />} />
                <Route path="/sprint" element={<BuildMine />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
              </Routes>
            </Layout>
          </React.Suspense>
        </LayoutWrapper>
      </Router>
    </LanguageProvider>
  );
}

export default App;