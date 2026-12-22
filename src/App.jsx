import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import "./App.css";
import "./index.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import MobileBottomNav from "./components/MobileBottomNav";
import SpinWinFloat from "./components/SpinWinFloat";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";
import Offers from "./pages/Offers";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/combos" element={<Products defaultTab="combos" />} />
            <Route path="/gifting" element={<Products defaultTab="gifting" />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/offers" element={<Offers />} />
          </Routes>
        </div>
        <Footer />
        <WhatsAppFloat />
        <SpinWinFloat />
        <MobileBottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;

