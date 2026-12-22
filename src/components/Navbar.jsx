import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiPhone, FiSearch } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { products, combos } from "../data/projects";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
  { name: "Combos", path: "/combos", badge: "SAVE" },
  { name: "Gifting Tales", path: "/gifting", badge: "NEW" },
  { name: "About", path: "/about" },
  { name: "Reviews", path: "/reviews" },
  { name: "Contact", path: "/contact" },
];

const MARQUEE_ITEMS = [
  "Spin & Win Up to 15% OFF on Your Order — Play Now",
  "Fresh Small-Batch Delivery Across India",
  "Trusted by 500+ Happy Families",
  "100% Natural Ingredients · Zero Preservatives",
  "Value Combo Packs Starting at ₹299",
];

const WHATSAPP = "919840929841";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const hasPicture = (item) =>
    Boolean(item.image) || (Array.isArray(item.images) && item.images.length > 0);

  const allCatalog = [
    ...products.filter(hasPicture).map((p) => ({ ...p, targetPath: "/products" })),
    ...combos.filter(hasPicture).map((c) => ({ ...c, targetPath: "/combos" })),
  ];

  const searchResults = query.trim()
    ? allCatalog
        .filter(
          (item) =>
            item.name.toLowerCase().includes(query.trim().toLowerCase()) ||
            (item.category && item.category.toLowerCase().includes(query.trim().toLowerCase())) ||
            (item.tagline && item.tagline.toLowerCase().includes(query.trim().toLowerCase()))
        )
        .slice(0, 6)
    : [];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setSearchFocused(false);
    setMobileSearchOpen(false);
  }, [location.pathname, location.search]);

  const isLinkActive = (linkPath) => {
    const currentFull = `${location.pathname}${location.search}`;
    if (linkPath.includes("?")) {
      return currentFull === linkPath;
    }
    if (linkPath === "/products") {
      return location.pathname === "/products" && !location.search;
    }
    return location.pathname === linkPath;
  };

  return (
    <>
      {/* ── Top Saffron Marquee Announcement Bar ── */}
      <Link
        to="/offers"
        className="block w-full overflow-hidden py-2 text-white text-[13px] sm:text-[14px] border-b hover:opacity-95 transition-opacity"
        style={{ backgroundColor: "#E36613", borderColor: "rgba(255,255,255,0.18)" }}
      >
        <div className="animate-rk-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center whitespace-nowrap font-semibold tracking-wide px-6">
              <span className="w-1.5 h-1.5 rounded-full bg-white/75 mr-4 flex-shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </Link>

      {/* ── Sticky Two-Tier Header (#FAF6F0 with modern frosted blur) ── */}
      <header
        className={`sticky top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "shadow-[0_8px_30px_rgba(17,17,17,0.06)]" : "shadow-none"
        }`}
        style={{
          backgroundColor: scrolled ? "rgba(250, 246, 240, 0.92)" : "#FAF6F0",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: "1px solid #EAE4DC",
        }}
      >
        {/* Row 1: Logo + Search Bar + Phone & WhatsApp Action */}
        <div className="max-w-[1410px] mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 sm:py-3">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* Mobile Hamburger */}
            <button
              onClick={() => setMenuOpen((p) => !p)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full transition-colors"
              style={{ color: "#111111" }}
              aria-label="Toggle menu"
            >
              {menuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>

            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
              <div
                className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl overflow-hidden flex-shrink-0 border transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundColor: "#FFFFFF", borderColor: "#EAE4DC" }}
              >
                <img
                  src="/images/logo-full.jpeg"
                  alt="Sivakami's Iyarkai Suvai"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <div
                  className="font-bold text-base sm:text-lg leading-none"
                  style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
                >
                  Sivakami&apos;s
                </div>
                <div className="text-[11px] font-extrabold tracking-wider uppercase mt-1" style={{ color: "#E36613" }}>
                  Iyarkai Suvai
                </div>
              </div>
            </Link>

            {/* Desktop Pill Search Bar (Raji's Kitchen style) */}
            <div ref={searchRef} className="hidden md:block flex-1 max-w-md lg:max-w-lg relative mx-4">
              <div
                className="flex items-center bg-white rounded-full px-4 py-2 transition-all duration-200"
                style={{
                  border: searchFocused ? "1.5px solid #E36613" : "1px solid #E2DACF",
                  boxShadow: searchFocused ? "0 0 0 4px rgba(227, 102, 19, 0.1)" : "0 1px 2px rgba(0,0,0,0.03)",
                }}
              >
                <FiSearch className="w-4 h-4 mr-2.5 flex-shrink-0" style={{ color: "#666666" }} />
                <input
                  type="search"
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="I'm looking for podis, health mixes, combos…"
                  className="w-full bg-transparent text-sm focus:outline-none"
                  style={{ color: "#111111" }}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-xs font-bold px-2"
                    style={{ color: "#666666" }}
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Instant Search Results Dropdown */}
              {searchFocused && query.trim() && (
                <div
                  className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl overflow-hidden z-50"
                  style={{ border: "1px solid #EAE4DC" }}
                >
                  {searchResults.length > 0 ? (
                    <div className="divide-y divide-[#F3EDE4]">
                      {searchResults.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            navigate(item.targetPath);
                            setSearchFocused(false);
                            setQuery("");
                          }}
                          className="w-full flex items-center gap-3 p-3 text-left hover:bg-[#FAF6F0] transition-colors cursor-pointer"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-11 h-11 rounded-lg object-contain bg-[#FAF6F0] p-0.5 flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-bold truncate" style={{ color: "#111111" }}>
                              {item.name}
                            </div>
                            <div className="text-xs truncate" style={{ color: "#777777" }}>
                              {item.category || "Combo Pack"}
                            </div>
                          </div>
                          <div className="text-sm font-extrabold flex-shrink-0" style={{ color: "#E36613" }}>
                            {item.sizes ? item.sizes[0].price : item.price || "Enquire"}
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-sm" style={{ color: "#666666" }}>
                      No matching products found.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Action Icons (Need Any Help + Mobile Search + WhatsApp CTA) */}
            <div className="flex items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={() => setMobileSearchOpen((p) => !p)}
                className="md:hidden w-9 h-9 flex items-center justify-center rounded-full"
                style={{ color: "#111111" }}
                aria-label="Search"
              >
                <FiSearch className="w-5 h-5" />
              </button>

              <a
                href="tel:+919840929841"
                className="hidden sm:flex items-center gap-2.5 group"
                aria-label="Call +91 98409 29841"
              >
                <div
                  className="w-9 h-9 rounded-full bg-white flex items-center justify-center border transition-colors group-hover:border-[#E36613]"
                  style={{ borderColor: "#EAE4DC", color: "#111111" }}
                >
                  <FiPhone className="w-4 h-4" />
                </div>
                <div className="hidden xl:flex flex-col leading-tight text-left">
                  <span className="text-[11px] font-semibold" style={{ color: "#666666" }}>
                    Need Any Help?
                  </span>
                  <span className="text-sm font-extrabold group-hover:text-[#E36613] transition-colors" style={{ color: "#111111" }}>
                    +91 98409 29841
                  </span>
                </div>
              </a>

              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white transition-all duration-200 hover:scale-[1.02]"
                style={{ backgroundColor: "#111111" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#E36613";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#111111";
                }}
              >
                <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
                <span className="hidden sm:inline">Order Now</span>
              </a>
            </div>
          </div>

          {/* Mobile Search Expandable */}
          {mobileSearchOpen && (
            <div className="md:hidden mt-3 pb-1">
              <div className="flex items-center bg-white rounded-full px-4 py-2 border" style={{ borderColor: "#E2DACF" }}>
                <FiSearch className="w-4 h-4 mr-2" style={{ color: "#666666" }} />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search podis, health mixes, combos..."
                  className="w-full bg-transparent text-sm focus:outline-none"
                  style={{ color: "#111111" }}
                />
              </div>
              {query.trim() && (
                <div className="mt-2 bg-white rounded-2xl border divide-y divide-[#F3EDE4]" style={{ borderColor: "#EAE4DC" }}>
                  {searchResults.length > 0 ? (
                    searchResults.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          navigate(item.targetPath);
                          setMobileSearchOpen(false);
                          setQuery("");
                        }}
                        className="w-full flex items-center gap-3 p-2.5 text-left"
                      >
                        <img src={item.image} alt={item.name} className="w-10 h-10 rounded object-contain bg-[#FAF6F0]" />
                        <span className="text-sm font-bold flex-1 truncate" style={{ color: "#111111" }}>{item.name}</span>
                        <span className="text-xs font-extrabold" style={{ color: "#E36613" }}>
                          {item.sizes ? item.sizes[0].price : item.price || "Enquire"}
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="p-3 text-xs text-center" style={{ color: "#666666" }}>No matches found.</div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Row 2: Horizontal Category Navigation Bar (Desktop) */}
        <div
          className="hidden lg:block"
          style={{ borderTop: "1px solid #FFFFFF" }}
        >
          <div className="max-w-[1410px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center justify-center gap-7 py-2.5" aria-label="Main navigation">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.path);
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="relative inline-flex items-center gap-1.5 py-1 text-[14px] transition-colors duration-200 hover:text-[#E36613]"
                    style={{
                      color: active ? "#E36613" : "#111111",
                      fontFamily: "'Libre Baskerville', Georgia, serif",
                      fontWeight: active ? 700 : 400,
                    }}
                  >
                    <span>{link.name}</span>
                    {link.badge && (
                      <span
                        className="text-[9px] font-sans font-extrabold px-1.5 py-0.5 rounded text-white leading-none"
                        style={{ backgroundColor: "#D0473E" }}
                      >
                        {link.badge}
                      </span>
                    )}
                    {active && (
                      <span
                        className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                        style={{ backgroundColor: "#E36613" }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
        {/* Mobile Quick Category Strip (1-tap horizontal scroll) */}
        <div className="lg:hidden border-t overflow-x-auto scrollbar-hide" style={{ borderColor: "#F2ECE3", backgroundColor: "#FFFFFF" }}>
          <div className="flex items-center gap-2 px-3.5 py-2 w-max">
            {[
              { name: "Products", path: "/products" },
              { name: "Combos", path: "/combos", badge: "SAVE" },
              { name: "Gifting", path: "/gifting", badge: "NEW" },
              { name: "About", path: "/about" },
              { name: "Reviews", path: "/reviews" },
              { name: "Contact", path: "/contact" },
            ].map((item) => {
              const active = isLinkActive(item.path);
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-colors"
                  style={
                    active
                      ? { backgroundColor: "#111111", color: "#FFFFFF" }
                      : { backgroundColor: "#FAF6F0", color: "#111111", border: "1px solid #EAE4DC" }
                  }
                >
                  <span>{item.name}</span>
                  {item.badge && (
                    <span
                      className="text-[9px] px-1.5 py-0.5 rounded-full text-white leading-none"
                      style={{ backgroundColor: "#D0473E" }}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col bg-white overflow-y-auto"
          >
            <div
              className="flex items-center justify-between px-5 py-4 text-white"
              style={{ backgroundColor: "#E36613" }}
            >
              <span className="font-bold text-base" style={{ fontFamily: "'Libre Baskerville', Georgia, serif" }}>
                Menu
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white/15"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <div className="divide-y divide-[#EAE4DC] px-5">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.path);
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="flex items-center justify-between py-4 text-base"
                    style={{
                      fontFamily: "'Libre Baskerville', Georgia, serif",
                      color: active ? "#E36613" : "#111111",
                      fontWeight: active ? 700 : 400,
                    }}
                  >
                    <span>{link.name}</span>
                    {link.badge && (
                      <span
                        className="text-[10px] font-sans font-extrabold px-2 py-0.5 rounded-full text-white"
                        style={{ backgroundColor: "#D0473E" }}
                      >
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
            <div className="p-5 mt-auto">
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-bold text-white"
                style={{ backgroundColor: "#25D366" }}
              >
                <FaWhatsapp className="w-5 h-5" />
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
