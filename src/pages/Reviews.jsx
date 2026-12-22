import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft, FaWhatsapp } from "react-icons/fa";
import ReviewCard from "../components/ReviewCard";
import { reviews } from "../data/reviews";

const Reviews = () => {
  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <main className="bg-white">
      {/* ── Editorial Hero (#FAF6F0) ── */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 text-center"
        style={{ backgroundColor: "#FAF6F0", borderBottom: "1px solid #EAE4DC" }}
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span
              className="inline-block px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-3"
              style={{ backgroundColor: "#F9F1DF", color: "#E36613", border: "1px solid #EADBC0" }}
            >
              Verified Feedback
            </span>
            <h1
              className="font-bold mb-3 leading-tight"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.1rem)",
                color: "#111111",
                fontFamily: "'Libre Baskerville', Georgia, serif",
              }}
            >
              Customer Reviews
            </h1>
            <p className="text-base mb-6" style={{ color: "#444444" }}>
              Real stories from families who love our homemade podis and health mixes.
            </p>

            {/* Rating Summary Pill */}
            <div
              className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white"
              style={{ border: "1px solid #EAE4DC", boxShadow: "0 4px 16px rgba(0,0,0,0.04)" }}
            >
              <div className="text-3xl font-extrabold" style={{ color: "#111111" }}>{avgRating}</div>
              <div className="text-left">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="w-4 h-4" style={{ color: "#FFA534" }} />
                  ))}
                </div>
                <div className="text-xs font-semibold mt-0.5" style={{ color: "#666666" }}>
                  {reviews.length} verified reviews
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Reviews Grid ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <ReviewCard key={review.id} review={review} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Leave a review CTA (#FAF6F0) ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#FAF6F0", borderTop: "1px solid #EAE4DC" }}>
        <div className="max-w-2xl mx-auto text-center">
          <div
            className="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto mb-4 shadow-sm"
            style={{ border: "1px solid #EAE4DC" }}
          >
            <FaQuoteLeft className="w-6 h-6" style={{ color: "#E36613" }} />
          </div>
          <h2
            className="font-bold mb-3"
            style={{
              fontSize: "clamp(1.65rem, 3vw, 2.25rem)",
              color: "#111111",
              fontFamily: "'Libre Baskerville', Georgia, serif",
            }}
          >
            Loved Our Podis &amp; Mixes?
          </h2>
          <p className="text-base leading-relaxed mb-7" style={{ color: "#555555" }}>
            Share your experience with us on WhatsApp and let us know which pack is your family&apos;s favourite!
          </p>
          <a
            href="https://wa.me/919840929841?text=Hi%20Sivakami!%20I'd%20like%20to%20share%20my%20feedback%20about%20your%20products."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm text-white transition-all duration-200 hover:scale-105"
            style={{ backgroundColor: "#25D366" }}
          >
            <FaWhatsapp className="w-5 h-5" />
            Share Your Feedback
          </a>
        </div>
      </section>
    </main>
  );
};

export default Reviews;
