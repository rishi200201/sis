import { Link, useLocation } from "react-router-dom";
import { HiSparkles } from "react-icons/hi";

const SpinWinFloat = () => {
  const location = useLocation();
  if (location.pathname === "/offers") return null;

  return (
    <Link
      to="/offers"
      aria-label="Play Spin and Win for discounts"
      className="fixed bottom-20 lg:bottom-6 left-4 lg:left-6 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-extrabold text-white shadow-lg transition-all duration-200 hover:scale-105"
      style={{
        backgroundColor: "#E36613",
        boxShadow: "0 8px 24px rgba(227, 102, 19, 0.38)",
      }}
    >
      <HiSparkles className="w-4 h-4 text-[#FFEB3B]" />
      <span>Spin &amp; Win</span>
    </Link>
  );
};

export default SpinWinFloat;
