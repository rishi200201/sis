import { motion } from "framer-motion";
import { HiHeart, HiShieldCheck, HiArrowRight } from "react-icons/hi";
import { GiMortar, GiMasonJar } from "react-icons/gi";
import { Link } from "react-router-dom";

const values = [
  {
    icon: <HiHeart className="w-7 h-7" />,
    title: "Homemade with Care",
    desc: "Every product is made with the same love and responsibility we apply to cooking for our own family.",
  },
  {
    icon: <HiShieldCheck className="w-7 h-7" />,
    title: "No Unnecessary Additives",
    desc: "Absolutely no artificial additives or preservatives. Only naturally clean, pure ingredients in every pack.",
  },
  {
    icon: <GiMortar className="w-7 h-7" />,
    title: "Traditional Methods",
    desc: "We use time-honoured preparation methods — with modern awareness of health and nutrition needs.",
  },
  {
    icon: <GiMasonJar className="w-7 h-7" />,
    title: "Fresh Small Batches",
    desc: "We prepare in small, controlled batches to ensure peak freshness and quality in every product that leaves our kitchen.",
  },
];

const timeline = [
  { year: "The Challenge", title: "A real everyday problem", desc: "Like many modern families, we found it difficult to balance work, home, and the responsibility of giving our children nutritious food. Limited time made healthy meal preparation a daily struggle." },
  { year: "The Realisation", title: "Healthy food, without resistance", desc: "Convincing children to eat healthy was never easy. We wanted to create food that could blend nutrition effortlessly into everyday meals — so children and adults would consume healthy ingredients without resistance." },
  { year: "The Beginning", title: "Multi-Seed Health Podi", desc: "This thought became the foundation of our first product — the Multi-Seed Health Podi. A nutritious blend that could be simply mixed with rice, dosa, or idli — easy for the whole family." },
  { year: "Today", title: "Serving 500+ families", desc: "What started as a solution for our own family became something we wanted to share. Today, hundreds of families enjoy our products — bringing wholesome nutrition to modern tables." },
];

const About = () => {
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
              Our Heritage
            </span>
            <h1
              className="font-bold mb-3 leading-tight"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.1rem)",
                color: "#111111",
                fontFamily: "'Libre Baskerville', Georgia, serif",
              }}
            >
              Our Story
            </h1>
            <p className="text-base max-w-2xl mx-auto m-0" style={{ color: "#444444" }}>
              Born from a real family need. Crafted with love. Delivered fresh to your home.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Story Section ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs font-extrabold tracking-widest uppercase" style={{ color: "#E36613" }}>
                Who We Are
              </span>
              <h2
                className="font-bold mt-2 mb-5 leading-tight"
                style={{
                  fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                  color: "#111111",
                  fontFamily: "'Libre Baskerville', Georgia, serif",
                }}
              >
                Tradition on a Plate
              </h2>
              <div className="space-y-4 text-base leading-relaxed" style={{ color: "#444444" }}>
                <p>
                  Sivakami&apos;s Iyarkai Suvai — which means &ldquo;Nature&apos;s Taste&rdquo; in Tamil — was born from a real, everyday experience.
                </p>
                <p>
                  Like many modern families, we found it difficult to balance work, home, and the responsibility of giving our children nutritious food. Limited time made daily preparation of healthy meals challenging. At the same time, convincing children to eat healthy was never easy.
                </p>
                <p>
                  This led us to create food products that could blend nutrition effortlessly into everyday meals — so children and adults could consume healthy ingredients without resistance. Our aim is to help families include wholesome nutrition naturally in their daily lives.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="rounded-[20px] p-8 sm:p-10 text-center relative overflow-hidden min-h-[340px] flex flex-col items-center justify-center"
                style={{ backgroundColor: "#F9F1DF", border: "1px solid #EAE4DC" }}
              >
                <div className="w-24 h-24 rounded-2xl bg-white p-2 shadow-sm border mb-6 flex items-center justify-center" style={{ borderColor: "#EAE4DC" }}>
                  <img
                    src="/images/logo-full.jpeg"
                    alt="Sivakami's Iyarkai Suvai"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p
                  className="text-2xl font-bold leading-snug"
                  style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
                >
                  &ldquo;Our products help<br />families eat well,<br />every single day.&rdquo;
                </p>
                <p className="text-sm font-bold mt-4" style={{ color: "#E36613" }}>
                  — Sivakami&apos;s Iyarkai Suvai
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Timeline (#FAF6F0) ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#FAF6F0", borderTop: "1px solid #EAE4DC" }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="font-bold leading-tight"
              style={{
                fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
                color: "#111111",
                fontFamily: "'Libre Baskerville', Georgia, serif",
              }}
            >
              How It All Began
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5" style={{ backgroundColor: "#E2DACF" }} />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="relative flex gap-8 pl-16"
                >
                  <div
                    className="absolute left-3.5 top-2 w-5 h-5 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: "#E36613" }}
                  />
                  <div
                    className="flex-1 p-6 rounded-[15px] bg-white"
                    style={{ border: "1px solid #EAE4DC", boxShadow: "0 4px 16px rgba(0,0,0,0.03)" }}
                  >
                    <div className="text-xs font-extrabold tracking-widest uppercase mb-1" style={{ color: "#E36613" }}>
                      {item.year}
                    </div>
                    <h3
                      className="font-bold text-lg mb-2"
                      style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed m-0" style={{ color: "#555555" }}>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Values (#FFFFFF) ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-12">
            <h2
              className="font-bold leading-tight"
              style={{
                fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
                color: "#111111",
                fontFamily: "'Libre Baskerville', Georgia, serif",
              }}
            >
              Our Promise
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-[18px] text-center transition-all duration-300 hover:-translate-y-1.5"
                style={{ backgroundColor: "#FAF6F0", border: "1px solid #EAE4DC" }}
              >
                <div
                  className="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto mb-4 shadow-sm"
                  style={{ color: "#E36613" }}
                >
                  {v.icon}
                </div>
                <h3
                  className="font-bold text-base mb-2"
                  style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
                >
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed m-0" style={{ color: "#555555" }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm text-white transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: "#E36613" }}
            >
              Shop Our Products <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
