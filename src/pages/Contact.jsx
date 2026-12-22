import { useState } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { HiPhone, HiLocationMarker, HiClock } from "react-icons/hi";

const WHATSAPP = "919840929841";
const PHONE = "+91 98409 29841";
const ADDRESS = "No 190, 164th Street, 6th Block, Muthamizh Nagar, Kodungaiyur, Chennai – 600118";

const PRODUCT_OPTIONS = [
  "Multi-Seed Health Podi (100g) — ₹150",
  "Classic Gun Powder (100g) — ₹85",
  "Paruppu Podi (100g) — ₹90",
  "Kulumbu Millagai Thool (100g / 250g / 500g / 1kg)",
  "Pure Chilli Powder (100g) — ₹80",
  "Kashmiri Chilli Powder (100g) — ₹85",
  "Kurma Masala (100g) — ₹80",
  "Karuppu Kavuni Sathu Maavu (250g / 500g)",
  "Choco Nuts Instant Health Mix (250g)",
  "Adai Dosa Pre-mix (500g) — ₹180",
  "Butter Milk Masala (50g) — ₹35",
  "The Traditional Trio Combo (₹299)",
  "The Nutrition Duo Combo (₹550)",
  "Signature Masala Collection Combo (₹300)",
  "Wholesome Family Combo (₹650)",
  "Custom-Made Homemade Ladoos (On Order)",
  "Other / Custom Order",
];

function buildMsg({ name, email, product, qty, message }) {
  return encodeURIComponent(
    `Hi Sivakami!\n\n` +
      `*Name:* ${name}\n*Email:* ${email}\n*Product Interest:* ${product}\n*Quantity:* ${qty}\n` +
      `*Message:*\n${message}\n\nLooking forward to hearing from you!`
  );
}

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", product: "", qty: "1", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = "Please enter your full name";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email";
    if (!form.product) e.product = "Please select a product";
    if (!form.message.trim()) e.message = "Please add a message";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    window.open(`https://wa.me/${WHATSAPP}?text=${buildMsg(form)}`, "_blank", "noopener,noreferrer");
    setSent(true);
    setTimeout(() => setSent(false), 6000);
    setForm({ name: "", email: "", product: "", qty: "1", message: "" });
  };

  const inputBase = "w-full rounded-xl px-4 py-3 text-sm font-semibold transition-all focus:outline-none";
  const inputStyle = { backgroundColor: "#FAF6F0", border: "1px solid #EAE4DC", color: "#111111" };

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
              Direct Support &amp; Orders
            </span>
            <h1
              className="font-bold mb-3 leading-tight"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.1rem)",
                color: "#111111",
                fontFamily: "'Libre Baskerville', Georgia, serif",
              }}
            >
              Get in Touch
            </h1>
            <p className="text-base max-w-xl mx-auto m-0" style={{ color: "#444444" }}>
              Ready to order or have a question? We&apos;re just a WhatsApp message away — we reply within minutes!
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Contact Grid ── */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-[380px_1fr] gap-8 lg:gap-10">
            {/* Info sidebar */}
            <div className="flex flex-col gap-5">
              <div
                className="p-7 rounded-[18px]"
                style={{ backgroundColor: "#FAF6F0", border: "1px solid #EAE4DC" }}
              >
                <h2
                  className="font-bold text-lg mb-6"
                  style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
                >
                  Contact Details
                </h2>
                <div className="space-y-5">
                  {[
                    { icon: <HiLocationMarker className="w-5 h-5" />, label: "Address", value: ADDRESS, href: null },
                    { icon: <HiPhone className="w-5 h-5" />, label: "Phone / WhatsApp", value: PHONE, href: `tel:${PHONE}` },
                    { icon: <HiClock className="w-5 h-5" />, label: "Hours", value: "Mon – Sat · 9 AM – 7 PM", href: null },
                  ].map(({ icon, label, value, href }) => (
                    <div key={label} className="flex items-start gap-3">
                      <div
                        className="w-9 h-9 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm"
                        style={{ color: "#E36613" }}
                      >
                        {icon}
                      </div>
                      <div>
                        <div className="text-[11px] font-extrabold uppercase tracking-wider mb-0.5" style={{ color: "#E36613" }}>
                          {label}
                        </div>
                        {href ? (
                          <a href={href} className="text-sm font-semibold hover:underline" style={{ color: "#111111" }}>
                            {value}
                          </a>
                        ) : (
                          <div className="text-sm font-semibold" style={{ color: "#111111" }}>{value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp direct CTA */}
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-5 rounded-[18px] transition-all duration-200 hover:scale-[1.02]"
                style={{ backgroundColor: "#25D366", boxShadow: "0 8px 24px rgba(37,211,102,0.28)" }}
              >
                <FaWhatsapp className="w-8 h-8 text-white flex-shrink-0" />
                <div>
                  <div className="text-white font-bold text-base">Order on WhatsApp</div>
                  <div className="text-white/85 text-xs">We reply within minutes</div>
                </div>
              </a>

              {/* Map */}
              <div className="rounded-[18px] overflow-hidden" style={{ height: "220px", border: "1px solid #EAE4DC" }}>
                <iframe
                  title="Sivakami's Iyarkai Suvai Location"
                  src="https://maps.google.com/maps?q=Muthamizh+Nagar+Kodungaiyur+Chennai+600118&output=embed&z=15"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div
              className="p-7 sm:p-9 rounded-[18px] bg-white"
              style={{ border: "1px solid #EAE4DC", boxShadow: "0 8px 30px rgba(0,0,0,0.04)" }}
            >
              <h2
                className="font-bold text-xl mb-2"
                style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
              >
                Send us a Message
              </h2>
              <p className="text-sm mb-7" style={{ color: "#666666" }}>
                Fill out the form and we&apos;ll open WhatsApp with your order details pre-filled — simple and fast!
              </p>

              {sent && (
                <div
                  className="mb-6 p-4 rounded-xl text-sm font-semibold"
                  style={{ backgroundColor: "#F0FFF4", border: "1px solid #86efac", color: "#166534" }}
                >
                  WhatsApp opened! We&apos;ll respond shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider mb-2" style={{ color: "#444444" }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className={inputBase}
                      style={{ ...inputStyle, borderColor: errors.name ? "#D0473E" : "#EAE4DC" }}
                    />
                    {errors.name && <p className="text-xs mt-1.5" style={{ color: "#D0473E" }}>{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider mb-2" style={{ color: "#444444" }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className={inputBase}
                      style={{ ...inputStyle, borderColor: errors.email ? "#D0473E" : "#EAE4DC" }}
                    />
                    {errors.email && <p className="text-xs mt-1.5" style={{ color: "#D0473E" }}>{errors.email}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider mb-2" style={{ color: "#444444" }}>
                      Product / Combo Interest *
                    </label>
                    <select
                      value={form.product}
                      onChange={(e) => handleChange("product", e.target.value)}
                      className={inputBase}
                      style={{ ...inputStyle, borderColor: errors.product ? "#D0473E" : "#EAE4DC" }}
                    >
                      <option value="">Select a product or combo</option>
                      {PRODUCT_OPTIONS.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                    {errors.product && <p className="text-xs mt-1.5" style={{ color: "#D0473E" }}>{errors.product}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider mb-2" style={{ color: "#444444" }}>
                      Quantity (packs)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      placeholder="1"
                      value={form.qty}
                      onChange={(e) => handleChange("qty", e.target.value)}
                      className={inputBase}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider mb-2" style={{ color: "#444444" }}>
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your order, delivery address, or any questions..."
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className={inputBase + " resize-none"}
                    style={{ ...inputStyle, borderColor: errors.message ? "#D0473E" : "#EAE4DC" }}
                  />
                  {errors.message && <p className="text-xs mt-1.5" style={{ color: "#D0473E" }}>{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-full font-bold text-sm text-white transition-all duration-200 hover:opacity-90 cursor-pointer"
                  style={{ backgroundColor: "#E36613" }}
                >
                  <FaWhatsapp className="w-5 h-5" />
                  Send via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
