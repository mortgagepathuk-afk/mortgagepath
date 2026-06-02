import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "sonner";
import Layout from "@/components/Layout";
import ScrollToTop from "@/components/ScrollToTop";
import Home from "@/pages/Home";
import Calculator from "@/pages/Calculator";
import Snapshot from "@/pages/Snapshot";
import FirstTimeBuyer from "@/pages/FirstTimeBuyer";
import Remortgage from "@/pages/Remortgage";
import FAQs from "@/pages/FAQs";
import Contact from "@/pages/Contact";
import Legal from "@/pages/Legal";

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/snapshot" element={<Snapshot />} />
            <Route path="/first-time-buyer-guide" element={<FirstTimeBuyer />} />
            <Route path="/remortgage-guide" element={<Remortgage />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Legal />} />
            <Route path="/cookies" element={<Legal />} />
            <Route path="/terms" element={<Legal />} />
            <Route path="/legal/:slug" element={<Legal />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
        <Toaster position="top-right" richColors closeButton />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
