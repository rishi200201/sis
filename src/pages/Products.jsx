import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { HiDocumentText, HiX, HiExternalLink } from "react-icons/hi";
import ProductCard from "../components/ProductCard";
import { products, combos } from "../data/projects";

const CATEGORIES = ["All", "Traditional Podis", "Health Mixes", "Cooking Masalas"];
const GIFTING_IG_URL = "https://www.instagram.com/thegiftingtales2026?cnvx=MWV5cjhjNG1pdmk5dw%3D%3D";

const hasPicture = (item) =>
  Boolean(item.image) || (Array.isArray(item.images) && item.images.length > 0);

const Products = ({ defaultTab = "products" }) => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const categoryParam = searchParams.get("category");
  const isCombosRoute =
    location.pathname === "/combos" || searchParams.get("tab") === "combos";
  const isGiftingRoute =
    location.pathname === "/gifting" || searchParams.get("tab") === "gifting";

  const activeTab = isGiftingRoute
    ? "gifting"
    : isCombosRoute
      ? "combos"
      : defaultTab;

  const [menuModalOpen, setMenuModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(
    categoryParam && CATEGORIES.includes(categoryParam) ? categoryParam : "All"
  );

  useEffect(() => {
    if (categoryParam && CATEGORIES.includes(categoryParam)) {
      setActiveCategory(categoryParam);
    } else if (!categoryParam) {
      setActiveCategory("All");
    }
  }, [categoryParam]);

  const picturedProducts = products.filter(hasPicture);
  const picturedCombos = combos.filter(hasPicture);

  const visible =
    activeTab === "combos" || activeTab === "gifting"
      ? picturedCombos
      : activeCategory === "All"
        ? picturedProducts
        : picturedProducts.filter((p) => p.category === activeCategory);

  return (
    <main className="bg-white">
      {/* ── Clean Editorial Header Band (#FAF6F0) ── */}
      <section
        className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 text-center"
        style={{ backgroundColor: "#FAF6F0", borderBottom: "1px solid #EAE4DC" }}
      >
        <div className="max-w-3xl mx-auto">
          <span
            className="inline-block px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-3"
            style={{ backgroundColor: "#F9F1DF", color: "#E36613", border: "1px solid #EADBC0" }}
          >
            {activeTab === "gifting"
              ? "Curated Gifting · @thegiftingtales2026"
              : activeTab === "combos"
                ? "Curated Value Bundles"
                : "Small-Batch Homemade"}
          </span>
          <h1
            className="font-bold mb-3 leading-tight"
            style={{
              fontSize: "clamp(1.9rem, 4.2vw, 3rem)",
              color: "#111111",
              fontFamily: "'Libre Baskerville', Georgia, serif",
            }}
          >
            {activeTab === "gifting"
              ? "The Gifting Tales"
              : activeTab === "combos"
                ? "Combo Packs"
                : "Our Products"}
          </h1>
          <p className="text-sm sm:text-base max-w-xl mx-auto m-0" style={{ color: "#444444" }}>
            {activeTab === "gifting"
              ? "Thoughtful gift hampers and bespoke festive assortments by Nithya Sivakami (@thegiftingtales2026), paired with our homemade collections."
              : activeTab === "combos"
                ? "Thoughtfully paired combo packs combining our homemade podis, health mixes, and signature masalas."
                : "Homemade with care, prepared in small batches with pure traditional ingredients. Click any product for Front/Back views & nutrition details."}
          </p>
          {activeTab === "products" && (
            <div className="mt-5">
              <button
                type="button"
                onClick={() => setMenuModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-[30px] text-xs sm:text-sm font-bold bg-white transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
                style={{ color: "#111111", border: "1px solid #EAE4DC" }}
              >
                <HiDocumentText className="w-4 h-4" style={{ color: "#E36613" }} />
                View Full Price Menu Card
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── Catalog Grid ── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1410px] mx-auto">
          {/* The Gifting Tales Brand Showcase Banner */}
          {activeTab === "gifting" && (
            <div
              className="mb-9 rounded-[18px] p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
              style={{ backgroundColor: "#FAF6F0", border: "1px solid #EAE4DC" }}
            >
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider mb-2" style={{ color: "#E36613" }}>
                  <FaInstagram className="w-4 h-4" />
                  @thegiftingtales2026 · Nithya Sivakami
                </div>
                <h2
                  className="font-bold text-xl sm:text-2xl mb-2"
                  style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
                >
                  Bespoke Gift Hampers &amp; Curated Celebrations
                </h2>
                <p className="text-sm leading-relaxed max-w-2xl m-0" style={{ color: "#555555" }}>
                  Explore exclusive gifting collections on Instagram or order our gift-ready homemade food combos below for weddings, housewarmings, festivals, and corporate gifting.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
                <a
                  href={GIFTING_IG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[30px] text-xs sm:text-sm font-bold text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: "#E36613" }}
                >
                  <FaInstagram className="w-4 h-4" />
                  Visit @thegiftingtales2026
                  <HiExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={`https://wa.me/919840929841?text=${encodeURIComponent("Hi! I'd like to enquire about custom gifting & hampers from The Gifting Tales (@thegiftingtales2026).")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[30px] text-xs sm:text-sm font-bold bg-white transition-all hover:bg-[#111111] hover:text-white"
                  style={{ color: "#111111", border: "1px solid #111111" }}
                >
                  <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
                  Custom Gift Enquiry
                </a>
              </div>
            </div>
          )}

          {/* Raji's Kitchen style bordered category pills (Products view only) */}
          {activeTab === "products" && (
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-9">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className="px-6 py-2 rounded-[30px] text-xs sm:text-sm font-bold transition-colors duration-200 cursor-pointer"
                    style={
                      isActive
                        ? { backgroundColor: "#111111", color: "#FFFFFF", border: "1px solid #111111" }
                        : { backgroundColor: "#FFFFFF", color: "#111111", border: "1px solid #EBEBEB" }
                    }
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5">
            {visible.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          {visible.length === 0 && (
            <div className="text-center py-20 text-gray-400">No items found.</div>
          )}
        </div>
      </section>

      {/* ── How to Order Banner (#FAF6F0) ── */}
      <section className="py-14 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#FAF6F0", borderTop: "1px solid #EAE4DC" }}>
        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-[18px] p-8 sm:p-12 text-center bg-white"
            style={{ border: "1px solid #EAE4DC", boxShadow: "0 8px 30px rgba(0,0,0,0.04)" }}
          >
            <h2
              className="font-bold mb-3"
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.1rem)",
                color: "#111111",
                fontFamily: "'Libre Baskerville', Georgia, serif",
              }}
            >
              How to Order
            </h2>
            <p className="text-sm mb-8" style={{ color: "#666666" }}>
              Simple, direct WhatsApp ordering — freshly packed on order.
            </p>
            <div className="grid sm:grid-cols-3 gap-6 text-left">
              {[
                { step: "1", title: "Pick Your Pack", desc: "Browse our products or combos and click \"Order Now\" on your choice." },
                { step: "2", title: "Confirm on WhatsApp", desc: "Send the pre-filled WhatsApp message with your delivery address." },
                { step: "3", title: "Receive Fresh", desc: "We prepare and pack fresh in small batches and deliver to your doorstep." },
              ].map((s) => (
                <div key={s.step} className="p-4 rounded-2xl" style={{ backgroundColor: "#FAF6F0" }}>
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center font-extrabold text-white text-sm mb-3"
                    style={{ backgroundColor: "#E36613" }}
                  >
                    {s.step}
                  </div>
                  <h3 className="font-bold text-sm mb-1" style={{ color: "#111111" }}>{s.title}</h3>
                  <p className="text-xs leading-relaxed m-0" style={{ color: "#555555" }}>{s.desc}</p>
                </div>
              ))}
            </div>
            <a
              href="https://wa.me/919840929841"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 px-8 py-3.5 rounded-full font-bold text-sm text-white transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: "#25D366" }}
            >
              <FaWhatsapp className="w-5 h-5" />
              Start Your Order on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Price Menu Card Modal */}
      <AnimatePresence>
        {menuModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(17,17,17,0.75)", backdropFilter: "blur(6px)" }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-white rounded-[20px] overflow-hidden shadow-2xl p-3"
            >
              <button
                type="button"
                onClick={() => setMenuModalOpen(false)}
                aria-label="Close price menu"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow border cursor-pointer hover:bg-[#FAF6F0]"
                style={{ borderColor: "#EAE4DC", color: "#111111" }}
              >
                <HiX className="w-5 h-5" />
              </button>
              <img
                src="/images/menu-card.jpeg"
                alt="Sivakami's Iyarkai Suvai Full Price Menu"
                className="w-full max-h-[82vh] object-contain rounded-[14px]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Products;
