import { Link, useLocation } from "react-router-dom";
import { HiOutlineHome, HiOutlineCollection, HiOutlineGift, HiOutlineStar } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP = "919840929841";

const MobileBottomNav = () => {
  const location = useLocation();

  const items = [
    { name: "Home", path: "/", icon: <HiOutlineHome className="w-5 h-5" /> },
    { name: "Shop", path: "/products", icon: <HiOutlineCollection className="w-5 h-5" /> },
    { name: "Combos", path: "/combos", icon: <HiOutlineGift className="w-5 h-5" /> },
    { name: "Reviews", path: "/reviews", icon: <HiOutlineStar className="w-5 h-5" /> },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t grid grid-cols-5 py-1.5 px-1 shadow-[0_-6px_24px_rgba(17,17,17,0.08)]"
      style={{
        borderColor: "#EAE4DC",
        backgroundColor: "rgba(255, 255, 255, 0.94)",
        backdropFilter: "blur(12px)",
      }}
    >
      {items.map((item) => {
        const active = location.pathname === item.path;
        return (
          <Link
            key={item.name}
            to={item.path}
            className="flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-bold transition-colors rounded-xl mx-0.5"
            style={{
              color: active ? "#E36613" : "#444444",
              backgroundColor: active ? "#FAF6F0" : "transparent",
            }}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        );
      })}
      <a
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-bold"
        style={{ color: "#25D366" }}
      >
        <FaWhatsapp className="w-5 h-5" />
        <span>Order</span>
      </a>
    </nav>
  );
};

export default MobileBottomNav;
