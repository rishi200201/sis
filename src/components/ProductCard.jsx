import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaStar } from "react-icons/fa";
import { HiOutlineEye, HiX, HiChevronLeft, HiChevronRight, HiOutlineSwitchHorizontal } from "react-icons/hi";
import { GiMortar } from "react-icons/gi";

const WHATSAPP = "919840929841";

const BADGE_COLORS = {
  "Best Seller": "#D0473E",
  "Family Value": "#D0473E",
  "Health Pick": "#E36613",
  "Signature": "#111111",
  "Classic": "#6B3E2E",
};

const ProductCard = ({ product, index = 0 }) => {
  const isMultiSize = Array.isArray(product.sizes) && product.sizes.length > 0;
  const [selectedSize, setSelectedSize] = useState(isMultiSize ? 0 : null);

  const imageList =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product.image
        ? [{ src: product.image, label: "Front" }]
        : [];
  const hasMultipleImages = imageList.length > 1;
  const [activeImg, setActiveImg] = useState(0);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const currentImage = imageList[activeImg] || null;
  const badgeBg = BADGE_COLORS[product.badge] || "#E36613";

  const handleOrder = () => {
    const msg = isMultiSize ? product.sizes[selectedSize].whatsappMsg : product.whatsappMsg;
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
        className="group flex flex-col bg-white rounded-[20px] overflow-hidden transition-all duration-300 hover:-translate-y-1"
        style={{
          border: "1px solid #EBEBEB",
          boxShadow: "0 2px 12px rgba(17, 17, 17, 0.03)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = "0 18px 38px -12px rgba(17, 17, 17, 0.14)";
          e.currentTarget.style.borderColor = "#E36613";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = "0 2px 12px rgba(17, 17, 17, 0.03)";
          e.currentTarget.style.borderColor = "#EBEBEB";
        }}
      >
        {/* Media Box (aspect-ratio 0.873 matching Raji's Kitchen) */}
        <div
          onClick={() => setQuickViewOpen(true)}
          className="relative aspect-[11/12] w-full overflow-hidden cursor-pointer flex items-center justify-center"
          style={{ backgroundColor: "#FAF6F0" }}
        >
          {/* Top-left Badge */}
          {product.badge && (
            <span
              className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 z-20 text-[9px] sm:text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-white shadow-xs"
              style={{ backgroundColor: badgeBg }}
            >
              {product.badge}
            </span>
          )}

          {/* Front/Back Indicator Pills on Bottom-Right (never collides with top-left badge on mobile) */}
          {hasMultipleImages && (
            <div
              className="absolute bottom-2 right-2 z-20 flex items-center gap-0.5 rounded-full p-0.5 shadow-sm"
              style={{ backgroundColor: "rgba(17,17,17,0.78)", backdropFilter: "blur(8px)" }}
              onClick={(e) => e.stopPropagation()}
            >
              {imageList.map((img, i) => (
                <button
                  key={img.label || i}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  className="px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold transition-all cursor-pointer"
                  style={
                    activeImg === i
                      ? { backgroundColor: "#E36613", color: "#FFFFFF" }
                      : { color: "#FAF6F0" }
                  }
                >
                  {img.label || `View ${i + 1}`}
                </button>
              ))}
            </div>
          )}

          {currentImage ? (
            <>
              <img
                src={currentImage.src}
                alt={`${product.name}${currentImage.label ? ` (${currentImage.label})` : ""}`}
                className={`w-full h-full object-contain p-1 transition-all duration-500 ${
                  hasMultipleImages && activeImg === 0
                    ? "group-hover:opacity-0"
                    : "group-hover:scale-[1.03]"
                }`}
                loading="lazy"
              />
              {hasMultipleImages && activeImg === 0 && (
                <img
                  src={imageList[1].src}
                  alt={`${product.name} (${imageList[1].label || "Back"})`}
                  className="absolute inset-0 w-full h-full object-contain p-1 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  loading="lazy"
                />
              )}
            </>
          ) : (
            <GiMortar className="w-14 h-14 opacity-40" style={{ color: "#E36613" }} />
          )}

          {/* Hover Bottom-Center Floating Action Circle Buttons (Desktop) */}
          <div
            className="hidden md:flex absolute inset-x-0 bottom-3 items-center justify-center gap-2 z-20 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-250"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickViewOpen(true)}
              aria-label="Quick view"
              title="Quick View"
              className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
              style={{ color: "#111111" }}
            >
              <HiOutlineEye className="w-4 h-4" />
            </button>
            {hasMultipleImages && (
              <button
                type="button"
                onClick={() => setActiveImg((p) => (p + 1) % imageList.length)}
                aria-label="Flip front/back"
                title="Flip Front / Back"
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md transition-colors hover:bg-[#E36613] hover:text-white cursor-pointer"
                style={{ color: "#111111" }}
              >
                <HiOutlineSwitchHorizontal className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Centered Information Block */}
        <div className="flex flex-col flex-1 p-3 sm:p-4 text-center">
          <button
            type="button"
            onClick={() => setQuickViewOpen(true)}
            className="text-[13px] sm:text-[15px] font-normal leading-snug mb-1.5 hover:text-[#E36613] transition-colors cursor-pointer bg-transparent border-0 p-0 line-clamp-2 min-h-[2.4em] flex items-center justify-center"
            style={{
              color: "#111111",
              fontFamily: "'Libre Baskerville', Georgia, serif",
            }}
          >
            {product.name}
          </button>

          {/* 5-star compact rating */}
          <div className="flex items-center justify-center gap-0.5 mb-1.5">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="w-3 h-3" style={{ color: "#FFA534" }} />
            ))}
          </div>

          <p className="text-[11px] sm:text-xs mb-2 m-0" style={{ color: "#777777" }}>
            {product.tagline}
            {product.weight ? ` · ${product.weight}` : ""}
          </p>

          {/* Combo Includes compact block */}
          {Array.isArray(product.includes) && product.includes.length > 0 && (
            <div
              className="mb-2.5 rounded-xl p-2 text-left"
              style={{ backgroundColor: "#FAF6F0", border: "1px solid #EBEBEB" }}
            >
              <div className="text-[10px] font-extrabold uppercase tracking-wider mb-1" style={{ color: "#E36613" }}>
                Combo Includes
              </div>
              <ul className="space-y-0.5 m-0 p-0 list-none">
                {product.includes.map((item) => (
                  <li key={item} className="text-[11px] flex items-start gap-1.5" style={{ color: "#444444" }}>
                    <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: "#E36613" }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Size Selector Pills if multi-size */}
          {isMultiSize && (
            <div className="flex flex-wrap items-center justify-center gap-1 mb-2">
              {product.sizes.map((s, i) => (
                <button
                  key={s.weight}
                  type="button"
                  onClick={() => setSelectedSize(i)}
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-all duration-150 cursor-pointer"
                  style={
                    selectedSize === i
                      ? { backgroundColor: "#111111", color: "#FFFFFF" }
                      : { backgroundColor: "#FAF6F0", color: "#111111", border: "1px solid #EBEBEB" }
                  }
                >
                  {s.weight}
                </button>
              ))}
            </div>
          )}

          {/* Price */}
          <div className="mt-auto pt-1 mb-3">
            <span className="text-[16px] font-extrabold" style={{ color: "#111111" }}>
              {isMultiSize
                ? product.sizes[selectedSize].price
                : product.price || "Enquire"}
            </span>
            {!isMultiSize && product.weight && product.price && (
              <span className="text-[11px] ml-1" style={{ color: "#777777" }}>
                / {product.weight}
              </span>
            )}
          </div>

          {/* Action CTA (Raji's Kitchen: #E36613 primary -> #111111 hover) */}
          <button
            type="button"
            onClick={handleOrder}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-[30px] text-xs sm:text-sm font-bold text-white transition-all duration-200 active:scale-[0.98] cursor-pointer"
            style={{ backgroundColor: "#E36613" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#111111";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#E36613";
            }}
          >
            <FaWhatsapp className="w-4 h-4" />
            Order Now
          </button>
        </div>
      </motion.div>

      {/* Product Quick View Modal */}
      <AnimatePresence>
        {quickViewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(17, 17, 17, 0.72)", backdropFilter: "blur(5px)" }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-white rounded-[20px] overflow-y-auto md:overflow-hidden shadow-2xl grid md:grid-cols-2 max-h-[90vh]"
            >
              <button
                type="button"
                onClick={() => setQuickViewOpen(false)}
                aria-label="Close modal"
                className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full flex items-center justify-center bg-white border shadow-sm hover:bg-[#FAF6F0] transition-colors cursor-pointer"
                style={{ borderColor: "#EBEBEB", color: "#111111" }}
              >
                <HiX className="w-5 h-5" />
              </button>

              {/* Left: Gallery */}
              <div className="relative flex flex-col items-center justify-center p-4" style={{ backgroundColor: "#FAF6F0" }}>
                {currentImage ? (
                  <img
                    src={currentImage.src}
                    alt={product.name}
                    className="max-h-[280px] sm:max-h-[400px] w-full object-contain rounded-xl"
                  />
                ) : (
                  <GiMortar className="w-16 h-16 opacity-40" style={{ color: "#E36613" }} />
                )}

                {hasMultipleImages && (
                  <div className="flex items-center gap-2 mt-3">
                    <button
                      type="button"
                      onClick={() => setActiveImg((p) => (p - 1 + imageList.length) % imageList.length)}
                      className="w-8 h-8 rounded-full bg-white border flex items-center justify-center hover:border-[#E36613] cursor-pointer"
                      style={{ borderColor: "#EBEBEB", color: "#111111" }}
                    >
                      <HiChevronLeft className="w-4 h-4" />
                    </button>
                    {imageList.map((img, i) => (
                      <button
                        key={img.label || i}
                        type="button"
                        onClick={() => setActiveImg(i)}
                        className="px-3.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer"
                        style={
                          activeImg === i
                            ? { backgroundColor: "#E36613", color: "#FFFFFF" }
                            : { backgroundColor: "#FFFFFF", color: "#111111", border: "1px solid #EBEBEB" }
                        }
                      >
                        {img.label || `View ${i + 1}`}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setActiveImg((p) => (p + 1) % imageList.length)}
                      className="w-8 h-8 rounded-full bg-white border flex items-center justify-center hover:border-[#E36613] cursor-pointer"
                      style={{ borderColor: "#EBEBEB", color: "#111111" }}
                    >
                      <HiChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Right: Details */}
              <div className="p-6 overflow-y-auto flex flex-col">
                {product.badge && (
                  <span
                    className="self-start text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white mb-2"
                    style={{ backgroundColor: badgeBg }}
                  >
                    {product.badge}
                  </span>
                )}
                <h3
                  className="text-xl font-bold mb-1"
                  style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
                >
                  {product.name}
                </h3>
                <p className="text-xs font-semibold mb-3" style={{ color: "#E36613" }}>
                  {product.tagline}
                </p>
                <div className="text-2xl font-extrabold mb-3" style={{ color: "#111111" }}>
                  {isMultiSize
                    ? `${product.sizes[selectedSize].price} (${product.sizes[selectedSize].weight})`
                    : product.price
                      ? `${product.price}${product.weight ? ` · ${product.weight}` : ""}`
                      : `Enquire${product.weight ? ` · ${product.weight}` : ""}`}
                </div>

                {isMultiSize && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.sizes.map((s, i) => (
                      <button
                        key={s.weight}
                        type="button"
                        onClick={() => setSelectedSize(i)}
                        className="px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer"
                        style={
                          selectedSize === i
                            ? { backgroundColor: "#111111", color: "#FFFFFF" }
                            : { backgroundColor: "#FAF6F0", color: "#111111", border: "1px solid #EBEBEB" }
                        }
                      >
                        {s.weight} — {s.price}
                      </button>
                    ))}
                  </div>
                )}

                <p className="text-sm leading-relaxed mb-4" style={{ color: "#444444" }}>
                  {product.description}
                </p>

                {Array.isArray(product.includes) && product.includes.length > 0 && (
                  <div className="mb-4 p-3 rounded-xl" style={{ backgroundColor: "#FAF6F0", border: "1px solid #EBEBEB" }}>
                    <div className="text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: "#E36613" }}>
                      What&apos;s Included
                    </div>
                    <ul className="space-y-1 text-xs m-0 p-0 list-none" style={{ color: "#444444" }}>
                      {product.includes.map((inc) => (
                        <li key={inc}>• {inc}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {product.ingredients && (
                  <div className="mb-3 text-xs leading-relaxed" style={{ color: "#444444" }}>
                    <strong style={{ color: "#111111" }}>Ingredients:</strong> {product.ingredients}
                  </div>
                )}

                {product.directions && (
                  <div className="mb-3 text-xs leading-relaxed" style={{ color: "#444444" }}>
                    <strong style={{ color: "#111111" }}>How to Use:</strong> {product.directions}
                  </div>
                )}

                {product.nutrition && (
                  <div className="mb-4 text-xs leading-relaxed" style={{ color: "#444444" }}>
                    <strong style={{ color: "#111111" }}>Nutrition:</strong> {product.nutrition}
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleOrder}
                  className="mt-auto w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full text-sm font-bold text-white transition-all cursor-pointer"
                  style={{ backgroundColor: "#E36613" }}
                >
                  <FaWhatsapp className="w-4 h-4" />
                  Order Now on WhatsApp
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProductCard;
