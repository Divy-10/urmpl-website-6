import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { ProductCategory, ProductDetail, ProductsIndex } from './pages/Products';
import { IndustriesIndex, IndustryDetail } from './pages/Industries';
import { GlobalNetwork } from './pages/GlobalNetwork';
import { HowWeWork } from './pages/HowWeWork';
import { Insights } from './pages/Insights';
import { Careers } from './pages/Careers';
import { Contact } from './pages/Contact';
import { RequestQuote } from './pages/RequestQuote';
import { PrivacyPolicy, TermsConditions } from './pages/Legal';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<ProductsIndex />} />
        <Route path="products/:category" element={<ProductCategory />} />
        <Route path="products/:category/:slug" element={<ProductDetail />} />
        <Route path="industries" element={<IndustriesIndex />} />
        <Route path="industries/:slug" element={<IndustryDetail />} />
        <Route path="global-network" element={<GlobalNetwork />} />
        <Route path="how-we-work" element={<HowWeWork />} />
        <Route path="insights" element={<Insights />} />
        <Route path="careers" element={<Careers />} />
        <Route path="contact" element={<Contact />} />
        <Route path="request-quote" element={<RequestQuote />} />
        <Route path="enquiry" element={<Navigate to="/request-quote" replace />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="privacy" element={<Navigate to="/privacy-policy" replace />} />
        <Route path="terms" element={<TermsConditions />} />
        <Route path="terms-and-conditions" element={<Navigate to="/terms" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
