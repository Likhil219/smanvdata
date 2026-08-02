import { BrowserRouter } from 'react-router-dom';
import { useEffect } from 'react';
import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/Common/ScrollToTop';
import PopupContactForm from './components/Common/PopupContactForm';
import SocialSidebar from './components/Common/SocialSidebar';

export default function App() {
  // Scroll to top on initial page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <BrowserRouter>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <PopupContactForm />
      <SocialSidebar />
      <AppRoutes />
      <ScrollToTop />
    </BrowserRouter>
  );
}
