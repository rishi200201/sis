import { Link } from "react-router-dom";
import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";
import { HiPhone, HiLocationMarker, HiMail, HiExternalLink } from "react-icons/hi";

const WHATSAPP = "919840929841";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#FAF6F0",
        borderTop: "1px solid #EAE4DC",
        color: "#444444",
      }}
    >
      <div className="max-w-[1410px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 lg:pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Col 1: Brand & Contact Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 border"
                style={{ backgroundColor: "#FFFFFF", borderColor: "#EAE4DC" }}
              >
                <img
                  src="/images/logo-full.jpeg"
                  alt="Sivakami's Iyarkai Suvai"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div
                  className="font-bold text-lg"
                  style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
                >
                  Sivakami&apos;s
                </div>
                <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "#E36613" }}>
                  Iyarkai Suvai
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "#444444" }}>
              Sivakami&apos;s Iyarkai Suvai brings you wholesome, homemade nutrition crafted with traditional recipes, natural ingredients, and a commitment to healthy living for every family.
            </p>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5">
                <HiPhone className="w-4 h-4 flex-shrink-0" style={{ color: "#E36613" }} />
                <a href="tel:+919840929841" className="font-semibold hover:text-[#E36613] transition-colors" style={{ color: "#111111" }}>
                  +91 98409 29841
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <HiMail className="w-4 h-4 flex-shrink-0" style={{ color: "#E36613" }} />
                <a href="mailto:sivakamiiyarkaisuvai@gmail.com" className="hover:text-[#E36613] transition-colors break-all">
                  sivakamiiyarkaisuvai@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <HiLocationMarker className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#E36613" }} />
                <span>Muthamizh Nagar, Kodungaiyur, Chennai – 600118</span>
              </li>
            </ul>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4
              className="font-bold mb-4 text-base"
              style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "Home", path: "/" },
                { name: "Shop All Products", path: "/products" },
                { name: "Combo Packs", path: "/combos" },
                { name: "The Gifting Tales", path: "/gifting" },
                { name: "Spin & Win Offers", path: "/offers" },
                { name: "Our Story", path: "/about" },
                { name: "Customer Reviews", path: "/reviews" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="hover:text-[#E36613] transition-colors duration-200 inline-block"
                    style={{ color: "#444444" }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Popular Categories */}
          <div>
            <h4
              className="font-bold mb-4 text-base"
              style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
            >
              Popular Category
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "Health Mixes", path: "/products?category=Health+Mixes" },
                { name: "Traditional Podis", path: "/products?category=Traditional+Podis" },
                { name: "Cooking Masalas", path: "/products?category=Cooking+Masalas" },
                { name: "Combo Packs", path: "/combos" },
                { name: "The Gifting Tales", path: "/gifting" },
              ].map((cat) => (
                <li key={cat.name}>
                  <Link
                    to={cat.path}
                    className="hover:text-[#E36613] transition-colors duration-200 inline-block"
                    style={{ color: "#444444" }}
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Follow Us & Direct Order */}
          <div>
            <h4
              className="font-bold mb-4 text-base"
              style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
            >
              Follow Us
            </h4>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "#444444" }}>
              Stay connected for fresh batches, seasonal combos, and traditional recipes from our kitchen.
            </p>
            <div className="flex items-center gap-3 mb-6">
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 text-white"
                style={{ backgroundColor: "#25D366" }}
              >
                <FaWhatsapp className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/sivakami_iyarkai.suvai?igsh=MTN0MTEyNTl4OHh5Zg=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 text-white"
                style={{ backgroundColor: "#E36613" }}
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 text-white"
                style={{ backgroundColor: "#111111" }}
              >
                <FaFacebook className="w-5 h-5" />
              </a>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: "#E36613" }}
            >
              <FaWhatsapp className="w-4 h-4" />
              Chat &amp; Order Now
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderColor: "#E2DACF", color: "#666666" }}
        >
          <p className="m-0 text-center sm:text-left leading-relaxed">
            Copyright © {new Date().getFullYear()} Sivakami&apos;s Iyarkai Suvai. All Rights Reserved.{" "}
            <span className="hidden md:inline text-[#999999]">· Where Tradition Meets Health</span>
          </p>

          <a
            href="https://rishikumarpvt.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white transition-all duration-200 hover:shadow-sm"
            style={{
              border: "1px solid #E2DACF",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#E36613";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#E2DACF";
            }}
          >
            <span
              className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-extrabold tracking-wider text-white flex-shrink-0 transition-colors duration-200 bg-[#111111] group-hover:bg-[#E36613]"
            >
              RK
            </span>
            <span className="text-xs font-medium" style={{ color: "#666666" }}>
              Developed by{" "}
              <span
                className="font-bold text-[#111111] transition-colors duration-200 group-hover:text-[#E36613]"
                style={{
                  fontFamily: "'Libre Baskerville', Georgia, serif",
                }}
              >
                Rishi Kumar
              </span>
            </span>
            <HiExternalLink
              className="w-3.5 h-3.5 transition-all duration-200 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5"
              style={{ color: "#E36613" }}
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
