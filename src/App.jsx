import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { LanguageProvider } from "./context/LanguageContext";
import { buildWhatsAppUrl } from "./data/edukkitData";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EnquiryModal from "./components/EnquiryModal";

import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CoursesPage from "./pages/CoursesPage";
import WorkshopsPage from "./pages/WorkshopsPage";
import ServicesPage from "./pages/ServicesPage";
import AboutPage from "./pages/AboutPage";
import GalleryPage from "./pages/GalleryPage";
import BlogPage from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [enquiryState, setEnquiryState] = useState({
    isOpen: false,
    initialData: null,
  });

  const openEnquiry = (data = {}) => {
    setEnquiryState({ isOpen: true, initialData: data });
  };

  const closeEnquiry = () => {
    setEnquiryState({ isOpen: false, initialData: null });
  };

  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-[#F7F9FF] text-[#11194A]">
          <Navbar onOpenEnquiry={openEnquiry} />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage onOpenEnquiry={openEnquiry} />} />
              <Route path="/products" element={<ProductsPage onOpenEnquiry={openEnquiry} />} />
              <Route
                path="/products/:id"
                element={<ProductDetailPage onOpenEnquiry={openEnquiry} />}
              />
              <Route path="/courses" element={<CoursesPage onOpenEnquiry={openEnquiry} />} />
              <Route path="/workshops" element={<WorkshopsPage />} />
              <Route path="/services" element={<ServicesPage onOpenEnquiry={openEnquiry} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>

          <Footer />

          {/* Floating WhatsApp Quick Action */}
          <a
            href={buildWhatsAppUrl("Hello Edukkit! I would like to enquire about your kits and programs.")}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with Edukkit on WhatsApp"
            className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#1E2B8F] px-4 py-3 text-xs font-bold text-[#F7F9FF] shadow-lg transition hover:scale-105 hover:bg-[#2A3BB5]"
          >
            <MessageCircle className="h-4 w-4 text-[#F2C92E]" />
            <span className="hidden sm:inline">WhatsApp Us</span>
          </a>

          <EnquiryModal
            isOpen={enquiryState.isOpen}
            onClose={closeEnquiry}
            initialData={enquiryState.initialData}
          />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
