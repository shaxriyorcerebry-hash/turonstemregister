import { motion } from "framer-motion";
import scienceAsset from "@/assets/science.jpg.asset.json";
import techAsset from "@/assets/tech.png.asset.json";
import engineeringAsset from "@/assets/engineering.jpg.asset.json";

const cards = [
  {
    label: "Ilmiy Tajribalar",
    desc: "Laboratoriya tajribalari va ilmiy kashfiyotlar",
    img: scienceAsset.url,
    color: "#00E5FF",
  },
  {
    label: "Texnologik Loyihalar",
    desc: "Dasturlash, robototexnika va AI loyihalari",
    img: techAsset.url,
    color: "#B24BF3",
  },
  {
    label: "Muhandislik Konstruksiyalari",
    desc: "Ko'priklar, mexanizmlar va 3D modellar",
    img: engineeringAsset.url,
    color: "#00E676",
  },
  {
    label: "Matematika Olimpiadalari",
    desc: "Mantiqiy masalalar va xalqaro tanlovlar",
    img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800",
    color: "#FF9100",
  },
];

export function PracticalWorks() {
  return (
    <section className="relative z-10 px-4 sm:px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="glow-text mb-10 sm:mb-14 text-center text-3xl sm:text-4xl md:text-6xl font-black text-[#00E5FF]"
          style={{ color: "#00E5FF" }}
        >
          Amaliy Loyihalar
        </motion.h2>

        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
          {cards.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl border-2"
              style={{
                borderColor: `${c.color}66`,
                boxShadow: `0 0 30px ${c.color}33`,
                background: "#0D1F3C",
              }}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={c.img}
                  alt={c.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/60 to-transparent opacity-90"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3
                  className="text-2xl md:text-3xl font-bold"
                  style={{ color: c.color, textShadow: `0 0 12px ${c.color}aa` }}
                >
                  {c.label}
                </h3>
                <p className="mt-2 max-h-0 overflow-hidden text-sm text-secondary opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                  {c.desc}
                </p>
              </div>
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ boxShadow: `inset 0 0 60px ${c.color}55` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
