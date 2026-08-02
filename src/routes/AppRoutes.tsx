import { Routes, Route, Navigate } from 'react-router-dom';
import LandingLayout from '../layouts/LandingLayout';
import CompanyLayout from '../layouts/CompanyLayout';

// Landing Pages
import WebsiteDevelopment from '../pages/landing/WebsiteDevelopment';
import MobileAppDevelopment from '../pages/landing/MobileAppDevelopment';
import CRMDevelopment from '../pages/landing/CRMDevelopment';
import SoftwareDevelopment from '../pages/landing/SoftwareDevelopment';
import ShopifyDevelopment from '../pages/landing/ShopifyDevelopment';
import SEOServices from '../pages/landing/SEOServices';
import AIDevelopment from '../pages/landing/AIDevelopment';
import DigitalMarketing from '../pages/landing/DigitalMarketing';

// Company Pages
import Home from '../pages/company/Home';
import About from '../pages/company/About';
import ITServices from '../pages/company/ITServices';
import Capabilities from '../pages/company/Capabilities';
import Industries from '../pages/company/Industries';
import Contact from '../pages/company/Contact';
import ThankYou from '../pages/company/ThankYou';

// Common Components
import PrivacyPolicyView from '../components/Common/PrivacyPolicyView';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Default redirect to main company home page */}
      <Route path="/" element={<Navigate to="/company" replace />} />

      {/* Landing Layout Routes */}
      <Route element={<LandingLayout />}>
        <Route path="/website-development-services" element={<WebsiteDevelopment />} />
        <Route path="/mobile-app-development" element={<MobileAppDevelopment />} />
        <Route path="/crm-development" element={<CRMDevelopment />} />
        <Route path="/software-development" element={<SoftwareDevelopment />} />
        <Route path="/shopify-development" element={<ShopifyDevelopment />} />
        <Route path="/seo-services" element={<SEOServices />} />
        <Route path="/ai-development" element={<AIDevelopment />} />
        <Route path="/digital-marketing" element={<DigitalMarketing />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyView />} />
      </Route>

      {/* Company Layout Routes */}
      <Route element={<CompanyLayout />}>
        <Route path="/company" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/it-services" element={<ITServices />} />
        <Route path="/capabilities" element={<Capabilities />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Fallback Catch-All */}
      <Route path="*" element={<Navigate to="/company" replace />} />
    </Routes>
  );
}
