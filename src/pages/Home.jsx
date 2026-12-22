import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import {
  HiArrowRight,
  HiChevronLeft,
  HiChevronRight,
  HiHeart,
  HiShieldCheck,
  HiSparkles,
  HiTruck,
  HiChatAlt2,
} from "react-icons/hi";
import { GiMortar, GiWheat } from "react-icons/gi";
import ProductCard from "../components/ProductCard";
import ReviewCard from "../components/ReviewCard";
import { products, combos } from "../data/projects";
import { reviews } from "../data/reviews";

const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: "100% Natural · Zero Preservatives",
    title: "Healthy Choices for Every Family",
    subtitle:
      "Homemade South Indian spice podis, heritage Sathu Maavu, and aromatic masalas crafted fresh in small batches.",
    ctaLabel: "Shop All Products",
    ctaTo: "/products",
    secondaryLabel: "Explore Combos",
    secondaryTo: "/combos",
    bannerImages: [
      { src: "/images/multiseed-hero.jpeg", alt: "Multi-Seed Health Podi" },
      { src: "/images/kulumbu-thool-studio.jpeg", alt: "Kulumbu Millagai Thool" },
      { src: "/images/chilli-powder.jpeg", alt: "Pure Chilli Powder" },
    ],
    bg: "linear-gradient(110deg, #FAF6F0 0%, #F9F1DF 55%, #F2E2C6 100%)",
  },
  {
    id: 2,
    eyebrow: "Combo Value · Starting at ₹299",
    title: "Curated Combo Packs for Every Kitchen",
    subtitle:
      "Bundle The Traditional Trio (₹299), Signature Masala Collection (₹300), The Nutrition Duo (₹550), or Wholesome Family Combo (₹650).",
    ctaLabel: "Shop Combo Packs",
    ctaTo: "/combos",
    secondaryLabel: "View Singles",
    secondaryTo: "/products",
    bannerImages: [
      { src: "/images/combo-traditional-trio.jpeg", alt: "The Traditional Trio" },
      { src: "/images/combo-nutrition-duo.jpeg", alt: "The Nutrition Duo" },
      { src: "/images/combo-wholesome-family.jpeg", alt: "Wholesome Family Combo" },
    ],
    bg: "linear-gradient(110deg, #F9F1DF 0%, #FAF6F0 55%, #F5E6CD 100%)",
  },
  {
    id: 3,
    eyebrow: "Daily Family Nutrition",
    title: "Heritage Health Mixes & Instant Blends",
    subtitle:
      "Slow-roasted Karuppu Kavuni Sathu Maavu and kid-loved Choco Nuts Instant Health Mix crafted for everyday nourishment.",
    ctaLabel: "Shop Health Mixes",
    ctaTo: "/products?category=Health+Mixes",
    secondaryLabel: "Nutrition Duo ₹550",
    secondaryTo: "/combos",
    bannerImages: [
      { src: "/images/kavuni-sathu-maavu-front.jpeg", alt: "Karuppu Kavuni Sathu Maavu" },
      { src: "/images/choco-nuts.jpeg", alt: "Choco Nuts Instant Health Mix" },
      { src: "/images/gunpowder-front.jpeg", alt: "Classic Gun Powder" },
    ],
    bg: "linear-gradient(110deg, #FAF6F0 0%, #F7EBD7 55%, #EFE0C5 100%)",
  },
];

const HOME_TABS = [
  "All Products",
  "Traditional Podis",
  "Health Mixes",
  "Cooking Masalas",
  "Combo Packs",
];

const EXPERIENCE_REELS = [
  {
    title: "Pure Chilli Powder",
    tag: "Homemade · ₹80",
    image: "/images/chilli-powder.jpeg",
    to: "/products?category=Cooking+Masalas",
  },
  {
    title: "Kulumbu Millagai Thool",
    tag: "100g – 1kg · From ₹80",
    image: "/images/kulumbu-thool-studio.jpeg",
    to: "/products?category=Cooking+Masalas",
  },
  {
    title: "Classic Gun Powder",
    tag: "Best Seller · ₹85",
    image: "/images/gunpowder-marketing.jpeg",
    to: "/products?category=Traditional+Podis",
  },
  {
    title: "The Traditional Trio",
    tag: "Combo Pack · ₹299",
    image: "/images/combo-traditional-trio.jpeg",
    to: "/combos",
  },
  {
    title: "Complete Price Menu",
    tag: "10+ Varieties · Pan India",
    image: "/images/menu-card.jpeg",
    to: "/products",
    contain: true,
  },
];

const TRUST_CARDS = [
  {
    icon: <GiWheat className="w-7 h-7" />,
    title: "Natural Ingredients",
    desc: "Made with pure, natural ingredients.",
  },
  {
    icon: <GiMortar className="w-7 h-7" />,
    title: "Traditional Recipes",
    desc: "Inspired by authentic homemade recipes.",
  },
  {
    icon: <HiShieldCheck className="w-7 h-7" />,
    title: "No Preservatives",
    desc: "Free from artificial preservatives and additives.",
  },
  {
    icon: <HiHeart className="w-7 h-7" />,
    title: "Homemade Production",
    desc: "Prepared with care in hygienic conditions.",
  },
  {
    icon: <HiSparkles className="w-7 h-7" />,
    title: "Premium Quality",
    desc: "Carefully crafted for consistent quality.",
  },
];

const COUNTERS = [
  { end: 500, suffix: "+", label: "Happy Families" },
  { end: 100, suffix: "%", label: "Natural Ingredients" },
  { end: 8, suffix: "+", label: "Homemade Products" },
  { end: 4, suffix: "", label: "Value Combo Packs" },
  { end: 5, suffix: ".0 / 5", label: "Customer Rating" },
];

function AnimatedCounterCard({ end, suffix, label, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 32;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      setVal(Math.round(end * progress));
      if (progress >= 1) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <div
      ref={ref}
      className={`group rounded-[18px] p-5 sm:p-6 h-[126px] sm:h-[140px] flex flex-col items-center justify-center gap-1.5 text-center transition-all duration-300 hover:-translate-y-1.5 ${className}`}
      style={{
        backgroundColor: "#FAF6F0",
        border: "1px solid #EAE4DC",
        boxShadow: "0 6px 22px rgba(0, 0, 0, 0.03)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#F47A20";
        e.currentTarget.style.boxShadow = "0 14px 32px -8px rgba(244, 122, 32, 0.16)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#EAE4DC";
        e.currentTarget.style.boxShadow = "0 6px 22px rgba(0, 0, 0, 0.03)";
      }}
    >
      <div
        className="text-[28px] sm:text-[32px] font-extrabold leading-none transition-colors duration-300 group-hover:text-[#F47A20]"
        style={{ color: "#111111" }}
      >
        {val}
        {suffix}
      </div>
      <div className="text-[13px] sm:text-[15px] font-semibold leading-snug" style={{ color: "#444444" }}>
        {label}
      </div>
    </div>
  );
}

const hasPicture = (item) =>
  Boolean(item.image) || (Array.isArray(item.images) && item.images.length > 0);

const Home = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [mobileHeroImg, setMobileHeroImg] = useState(0);
  const [activeTab, setActiveTab] = useState("All Products");

  useEffect(() => {
    setMobileHeroImg(0);
  }, [slideIdx]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const picturedProducts = products.filter(hasPicture);
  const picturedCombos = combos.filter(hasPicture);

  const tabItems =
    activeTab === "Combo Packs"
      ? picturedCombos
      : activeTab === "All Products"
        ? picturedProducts.slice(0, 8)
        : picturedProducts.filter((p) => p.category === activeTab);

  const featuredPodisAndMasalas = picturedProducts.filter((p) =>
    [1, 2, 4, 8].includes(p.id)
  );

  return (
    <main className="bg-white">
      {/* ── 1. FULL-WIDTH SLIDESHOW BANNER (Raji's Kitchen wide banner) ── */}
      <section
        className="relative w-full overflow-hidden border-b"
        style={{ background: currentSlide.bg, borderColor: "#EAE4DC" }}
      >
        <div className="max-w-[1410px] mx-auto px-4 sm:px-14 lg:px-16 py-8 sm:py-10 lg:py-12 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center"
            >
              {/* Left Banner Copy */}
              <div className="lg:col-span-5 text-center lg:text-left">
                <span
                  className="inline-block px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider mb-3.5"
                  style={{ backgroundColor: "#E36613", color: "#FFFFFF" }}
                >
                  {currentSlide.eyebrow}
                </span>

                <h1
                  className="font-bold leading-[1.18] mb-3.5"
                  style={{
                    fontSize: "clamp(1.85rem, 3.4vw, 2.85rem)",
                    color: "#111111",
                    fontFamily: "'Libre Baskerville', Georgia, serif",
                  }}
                >
                  {currentSlide.title}
                </h1>

                <p className="text-sm sm:text-[15px] leading-relaxed mb-6 max-w-lg mx-auto lg:mx-0" style={{ color: "#444444" }}>
                  {currentSlide.subtitle}
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <Link
                    to={currentSlide.ctaTo}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-[30px] font-bold text-sm text-white transition-all duration-200 hover:opacity-90"
                    style={{ backgroundColor: "#E36613" }}
                  >
                    {currentSlide.ctaLabel}
                    <HiArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={currentSlide.secondaryTo}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-[30px] font-bold text-sm bg-white transition-all duration-200 hover:bg-[#111111] hover:text-white"
                    style={{ color: "#111111", border: "1px solid #111111" }}
                  >
                    {currentSlide.secondaryLabel}
                  </Link>
                </div>
              </div>

              {/* Right Wide 3-Panel Showcase on Desktop + Crisp Single Hero Card with Thumbnails on Mobile */}
              <div className="lg:col-span-7">
                {/* Desktop / Tablet 3-panel staggered showcase */}
                <div className="hidden md:grid grid-cols-3 gap-4 items-center">
                  {currentSlide.bannerImages.map((img, i) => (
                    <div
                      key={img.src}
                      className={`rounded-[18px] bg-white p-2 border transition-all duration-300 ${
                        i === 1
                          ? "-translate-y-2 shadow-[0_20px_44px_-14px_rgba(227,102,19,0.25)]"
                          : "shadow-sm"
                      }`}
                      style={{ borderColor: i === 1 ? "#F4C29F" : "#EAE4DC" }}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full aspect-[11/12] object-contain rounded-[12px]"
                      />
                    </div>
                  ))}
                </div>

                {/* Mobile Single Large Uncropped Card + Mini Thumbnails */}
                <div className="md:hidden flex flex-col items-center">
                  <div
                    className="w-full max-w-[300px] rounded-[20px] bg-white p-2 border shadow-md"
                    style={{ borderColor: "#EAE4DC" }}
                  >
                    <img
                      src={currentSlide.bannerImages[mobileHeroImg]?.src || currentSlide.bannerImages[0].src}
                      alt={currentSlide.bannerImages[mobileHeroImg]?.alt || currentSlide.title}
                      className="w-full aspect-[11/12] object-contain rounded-[14px]"
                    />
                  </div>
                  <div className="flex items-center justify-center gap-2 mt-3">
                    {currentSlide.bannerImages.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setMobileHeroImg(idx)}
                        aria-label={`View ${img.alt}`}
                        className="p-1 rounded-xl bg-white transition-all cursor-pointer"
                        style={{
                          border: mobileHeroImg === idx ? "2px solid #E36613" : "1px solid #EAE4DC",
                          opacity: mobileHeroImg === idx ? 1 : 0.65,
                        }}
                      >
                        <img src={img.src} alt={img.alt} className="w-10 h-10 object-contain rounded-lg" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Left / Right Circular Slider Arrows */}
          <button
            type="button"
            onClick={() => setSlideIdx((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            aria-label="Previous slide"
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white items-center justify-center shadow-sm transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
            style={{ border: "1px solid #EBEBEB", color: "#111111" }}
          >
            <HiChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setSlideIdx((p) => (p + 1) % HERO_SLIDES.length)}
            aria-label="Next slide"
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white items-center justify-center shadow-sm transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
            style={{ border: "1px solid #EBEBEB", color: "#111111" }}
          >
            <HiChevronRight className="w-5 h-5" />
          </button>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlideIdx(i)}
                aria-label={`Slide ${i + 1}`}
                className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                style={{
                  width: slideIdx === i ? "26px" : "8px",
                  backgroundColor: slideIdx === i ? "#E36613" : "#CFC5B6",
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. COLLECTION TAB SECTION ("Healthy Choices for Every Family") ── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1410px] mx-auto">
          <div className="text-center mb-7">
            <h2
              className="font-bold m-0"
              style={{
                fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
                color: "#111111",
                fontFamily: "'Libre Baskerville', Georgia, serif",
              }}
            >
              Healthy Choices for Every Family
            </h2>
          </div>

          {/* Raji's Kitchen Clean Bordered Pill Tabs */}
          <div className="flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3 overflow-x-auto scrollbar-hide pb-2 mb-7 sm:mb-8 snap-x">
            {HOME_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className="snap-start whitespace-nowrap px-5 sm:px-6 py-2 rounded-[30px] text-xs sm:text-sm font-bold transition-colors duration-200 cursor-pointer hover:bg-[#111111] hover:text-white"
                  style={
                    isActive
                      ? { backgroundColor: "#111111", color: "#FFFFFF", border: "1px solid #111111" }
                      : { backgroundColor: "#FFFFFF", color: "#111111", border: "1px solid #EBEBEB" }
                  }
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* 2-col mobile / 4-col desktop grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {tabItems.map((item, i) => (
              <ProductCard key={item.id} product={item} index={i} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to={activeTab === "Combo Packs" ? "/combos" : "/products"}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-[30px] font-bold text-sm text-white transition-all duration-200 hover:bg-[#111111]"
              style={{ backgroundColor: "#E36613" }}
            >
              {activeTab === "Combo Packs" ? "View All Combo Packs" : "View All Products"}
              <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 3. "The Sivakami's Experience" (Vertical Story Strip matching Raji's Kitchen) ── */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1410px] mx-auto">
          <div className="text-center mb-8">
            <h2
              className="font-bold m-0"
              style={{
                fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
                color: "#111111",
                fontFamily: "'Libre Baskerville', Georgia, serif",
              }}
            >
              The Sivakami&apos;s Experience
            </h2>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-3.5 pb-2 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible">
            {EXPERIENCE_REELS.map((reel) => (
              <Link
                key={reel.title}
                to={reel.to}
                className="group min-w-[66%] sm:min-w-[40%] lg:min-w-0 snap-start flex flex-col rounded-[16px] overflow-hidden border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                style={{ borderColor: "#EBEBEB" }}
              >
                <div
                  className="aspect-[4/4.5] w-full overflow-hidden flex items-center justify-center p-1.5"
                  style={{ backgroundColor: "#FAF6F0" }}
                >
                  <img
                    src={reel.image}
                    alt={reel.title}
                    className="w-full h-full object-contain rounded-[10px] transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="p-3 text-center border-t" style={{ borderColor: "#EBEBEB" }}>
                  <div className="text-[11px] font-extrabold mb-0.5" style={{ color: "#E36613" }}>
                    {reel.tag}
                  </div>
                  <div
                    className="text-xs sm:text-sm font-bold leading-snug group-hover:text-[#E36613] transition-colors"
                    style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
                  >
                    {reel.title}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. "Why Families Trust Sivakami's" (5-col Icon Cards) ── */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1410px] mx-auto">
          <div className="text-center mb-8">
            <h2
              className="font-bold m-0"
              style={{
                fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
                color: "#111111",
                fontFamily: "'Libre Baskerville', Georgia, serif",
              }}
            >
              Why Families Trust Sivakami&apos;s
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {TRUST_CARDS.map((card, i) => (
              <div
                key={card.title}
                className={`group rounded-[18px] p-4 sm:p-6 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1.5 ${
                  i === TRUST_CARDS.length - 1 ? "col-span-2 sm:col-span-1" : ""
                }`}
                style={{
                  backgroundColor: "#FAF6F0",
                  border: "1px solid #EAE4DC",
                }}
              >
                <div
                  className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-3.5 transition-transform duration-300 group-hover:scale-110"
                  style={{ color: "#E36613" }}
                >
                  {card.icon}
                </div>
                <h3
                  className="font-bold text-sm sm:text-base mb-1.5"
                  style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
                >
                  {card.title}
                </h3>
                <p className="text-xs sm:text-[13px] leading-relaxed m-0" style={{ color: "#555555" }}>
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. CURATED COMBO PACKS CAROUSEL ── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1410px] mx-auto">
          <div className="text-center mb-8">
            <h2
              className="font-bold m-0 mb-2"
              style={{
                fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
                color: "#111111",
                fontFamily: "'Libre Baskerville', Georgia, serif",
              }}
            >
              Value Combo Packs for Every Family
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {picturedCombos.map((combo, i) => (
              <ProductCard key={combo.id} product={combo} index={i} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/combos"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-[30px] font-bold text-sm text-white transition-all duration-200 hover:bg-[#111111]"
              style={{ backgroundColor: "#E36613" }}
            >
              View All Combos <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 6. TRADITIONAL PODIS & MASALAS CAROUSEL ── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1410px] mx-auto">
          <div className="text-center mb-8">
            <h2
              className="font-bold m-0 mb-2"
              style={{
                fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
                color: "#111111",
                fontFamily: "'Libre Baskerville', Georgia, serif",
              }}
            >
              Traditional Podis &amp; Cooking Masalas
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {featuredPodisAndMasalas.map((item, i) => (
              <ProductCard key={item.id} product={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. 5-COLUMN ANIMATED COUNTERS (Raji's Kitchen counter grid) ── */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1410px] mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5">
            {COUNTERS.map((c, i) => (
              <AnimatedCounterCard
                key={c.label}
                {...c}
                className={i === COUNTERS.length - 1 ? "col-span-2 sm:col-span-1" : ""}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 7B. SPIN & WIN DISCOUNT ENGAGEMENT BANNER ── */}
      <section className="py-10 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#F9F1DF" }}>
        <div className="max-w-[1410px] mx-auto">
          <div
            className="rounded-[20px] p-6 sm:p-10 bg-white flex flex-col lg:flex-row items-center justify-between gap-6"
            style={{ border: "1px solid #EAE4DC", boxShadow: "0 10px 30px rgba(17,17,17,0.04)" }}
          >
            <div className="text-center lg:text-left">
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider mb-3 text-white"
                style={{ backgroundColor: "#E36613" }}
              >
                <HiSparkles className="w-3.5 h-3.5" />
                Customer Rewards
              </span>
              <h2
                className="font-bold mb-2 leading-snug"
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2.15rem)",
                  color: "#111111",
                  fontFamily: "'Libre Baskerville', Georgia, serif",
                }}
              >
                Spin &amp; Win Instant Discounts
              </h2>
              <p className="text-sm sm:text-base max-w-xl m-0" style={{ color: "#555555" }}>
                Share your contact details, spin the reward wheel, and unlock up to 15% OFF or ₹50 OFF Combo coupons for your order.
              </p>
            </div>
            <Link
              to="/offers"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-[30px] font-bold text-sm text-white transition-all duration-200 hover:bg-[#111111] flex-shrink-0"
              style={{ backgroundColor: "#E36613" }}
            >
              <HiSparkles className="w-4 h-4" />
              Play Spin &amp; Win
              <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 8. CUSTOMER REVIEWS ── */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1410px] mx-auto">
          <div className="text-center mb-8">
            <h2
              className="font-bold mb-2"
              style={{
                fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
                color: "#111111",
                fontFamily: "'Libre Baskerville', Georgia, serif",
              }}
            >
              What Our Customers Say
            </h2>
            <div className="flex items-center justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="w-4 h-4" style={{ color: "#FFA534" }} />
              ))}
              <span className="ml-2 text-sm font-bold" style={{ color: "#111111" }}>
                5.0 · 500+ Happy Families
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.slice(0, 3).map((r, i) => (
              <ReviewCard key={r.id} review={r} index={i} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-[30px] font-bold text-sm transition-all hover:bg-[#111111] hover:text-white"
              style={{ color: "#111111", border: "1px solid #111111" }}
            >
              Read All Reviews <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 9. BOTTOM 4-COLUMN ASSURANCE BAR (Raji's Kitchen pre-footer bar) ── */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-white border-t" style={{ borderColor: "#EBEBEB" }}>
        <div className="max-w-[1410px] mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <GiWheat className="w-6 h-6" />,
                title: "Natural Ingredients",
                desc: "Hand-picked pure grains, pulses & spices",
              },
              {
                icon: <HiTruck className="w-6 h-6" />,
                title: "Fresh Batch Dispatch",
                desc: "Prepared fresh and packed hygienically",
              },
              {
                icon: <HiShieldCheck className="w-6 h-6" />,
                title: "Zero Preservatives",
                desc: "No artificial colours or additives",
              },
              {
                icon: <HiChatAlt2 className="w-6 h-6" />,
                title: "Customer Care",
                desc: "Instant WhatsApp help · +91 98409 29841",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3.5">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#FAF6F0", color: "#E36613", border: "1px solid #EBEBEB" }}
                >
                  {item.icon}
                </div>
                <div>
                  <h3
                    className="font-bold text-sm mb-0.5"
                    style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs m-0 leading-relaxed" style={{ color: "#666666" }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
