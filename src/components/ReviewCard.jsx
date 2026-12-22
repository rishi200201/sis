import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { FiMessageSquare } from "react-icons/fi";

const ReviewCard = ({ review, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.3) }}
      className="relative flex flex-col p-6 rounded-[15px] bg-white transition-all duration-300 hover:-translate-y-1"
      style={{
        border: "1px solid #EAE4DC",
        boxShadow: "0 4px 18px rgba(0,0,0,0.04)",
      }}
    >
      <FiMessageSquare
        className="absolute top-5 right-5 w-7 h-7 opacity-10"
        style={{ color: "#E36613" }}
      />

      {/* Judge.me style stars (#FFA534) */}
      <div className="flex items-center gap-1 mb-3.5">
        {[...Array(review.rating)].map((_, i) => (
          <FaStar key={i} className="w-4 h-4" style={{ color: "#FFA534" }} />
        ))}
        {[...Array(5 - review.rating)].map((_, i) => (
          <FaStar key={`e-${i}`} className="w-4 h-4 opacity-20" style={{ color: "#FFA534" }} />
        ))}
      </div>

      {/* Review text */}
      <p className="text-sm leading-relaxed flex-1 mb-5 italic" style={{ color: "#444444" }}>
        &ldquo;{review.review}&rdquo;
      </p>

      {/* Product tag */}
      <div
        className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-4"
        style={{ backgroundColor: "#FAF6F0", color: "#E36613", border: "1px solid #EAE4DC" }}
      >
        <FaStar className="w-3 h-3" />
        {review.product}
      </div>

      {/* Reviewer */}
      <div
        className="flex items-center gap-3 pt-4"
        style={{ borderTop: "1px solid #EAE4DC" }}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
          style={{ backgroundColor: "#111111" }}
        >
          {review.avatar}
        </div>
        <div>
          <div className="font-bold text-sm" style={{ color: "#111111" }}>{review.name}</div>
          <div className="text-xs" style={{ color: "#777777" }}>
            {review.location} · {review.date}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ReviewCard;
