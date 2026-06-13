import { motion } from "framer-motion";
import { Atom, Cpu, Cog, Sigma, Lightbulb, Rocket, Users } from "lucide-react";
import buildingAsset from "@/assets/turon-building.jpg.asset.json";

const letters = [
  { letter: "S", name: "Science", sub: "Tabiat sirlarini kashf et", color: "#00E5FF", Icon: Atom },
  { letter: "T", name: "Technology", sub: "Kelajak texnologiyalarini yasat", color: "#B24BF3", Icon: Cpu },
  { letter: "E", name: "Engineering", sub: "Inshootlar va tizimlar qur", color: "#00E676", Icon: Cog },
  { letter: "M", name: "Mathematics", sub: "Mantiq va raqamlar olamida", color: "#FF9100", Icon: Sigma },
];

const infoCards = [
  {
    Icon: Lightbulb,
    color: "#00E5FF",
    title: "Tanqidiy Fikrlash",
    text: "STEM ta'limi o'quvchilarda muammolarga ijodiy yondashuv va mantiqiy fikrlash ko'nikmalarini rivojlantiradi. Har bir savol yangi kashfiyotga eshik ochadi.",
  },
  {
    Icon: Rocket,
    color: "#B24BF3",
    title: "Kelajak Kasblari",
    text: "Dunyodagi eng talab yuqori kasblarning 80% dan ko'prog'i STEM sohalari bilan bog'liq. Dasturchi, muhandis, data scientist, biotexnolog — bular kelajak kasblari.",
  },
  {
    Icon: Users,
    color: "#00E676",
    title: "Jamoa Ishlash",
    text: "STEM loyihalari doimo jamoa bo'lib ishlashni talab qiladi. O'quvchilar birgalikda loyiha yaratib, muloqot va hamkorlik ko'nikmalarini oshiradilar.",
  },
];

const stats = [
  { num: "150+", label: "Ilmiy loyihalar", color: "#00E5FF" },
  { num: "500+", label: "Bitiruvchilar", color: "#B24BF3" },
  { num: "20+", label: "Xalqaro mukofotlar", color: "#00E676" },
  { num: "95%", label: "Oliy ta'limga kirish", color: "#FF9100" },
];

export function StemHero() {
  return (
    <section className="relative px-6 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <img
        src={buildingAsset.url}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        style={{ opacity: 0.2, zIndex: 0 }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0A1628]/60 via-[#0A1628]/40 to-[#0A1628]" />

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm font-medium uppercase tracking-[0.4em] text-secondary"
        >
          STEM Maktabi
        </motion.p>

        <div className="mb-16 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4 md:gap-8">
          {letters.map((l, i) => (
            <motion.div
              key={l.letter}
              initial={{ opacity: 0, y: -120, rotate: -10 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.2 + i * 0.18, type: "spring", stiffness: 140, damping: 12 }}
              whileHover={{ scale: 1.06, y: -6 }}
              className="group relative cursor-pointer rounded-3xl border p-6 md:p-8 backdrop-blur-sm transition-all"
              style={{
                background: "linear-gradient(160deg, rgba(13,31,60,0.95), rgba(10,22,40,0.95))",
                borderColor: `${l.color}55`,
                boxShadow: `0 0 24px ${l.color}33, inset 0 0 30px ${l.color}11`,
              }}
            >
              <div
                className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ boxShadow: `0 0 50px ${l.color}, inset 0 0 40px ${l.color}33` }}
              />
              <div
                className="relative text-[96px] md:text-[128px] font-black leading-none"
                style={{ color: l.color, textShadow: `0 0 24px ${l.color}, 0 0 48px ${l.color}88` }}
              >
                {l.letter}
              </div>
              <div className="relative mt-2 text-xl font-bold" style={{ color: l.color }}>
                {l.name}
              </div>
              <div className="relative mt-2 min-h-[2.5rem] text-sm text-secondary">{l.sub}</div>
              <div className="relative mt-4 flex justify-center">
                <l.Icon size={32} style={{ color: l.color, filter: `drop-shadow(0 0 8px ${l.color})` }} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* STEM nima? info block */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="glow-text text-4xl md:text-6xl font-black mb-6"
          style={{ color: "#00E5FF" }}
        >
          STEM nima?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto max-w-3xl text-base md:text-lg leading-relaxed text-secondary mb-14"
        >
          STEM — Science (Fan), Technology (Texnologiya), Engineering (Muhandislik) va Mathematics (Matematika) so'zlarining bosh harflaridan tashkil topgan. Bu yo'nalish o'quvchilarga faqat nazariy bilim berish bilan cheklanmay, ularni real hayotiy muammolarni hal etishga o'rgatadi.
        </motion.p>

        <div className="mb-16 grid gap-6 md:grid-cols-3">
          {infoCards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="rounded-2xl border p-6 text-left backdrop-blur-sm"
              style={{
                background: "linear-gradient(160deg, rgba(13,31,60,0.85), rgba(10,22,40,0.85))",
                borderColor: `${c.color}44`,
                boxShadow: `0 0 20px ${c.color}22, inset 0 0 24px ${c.color}0a`,
              }}
            >
              <div
                className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl"
                style={{
                  background: `${c.color}1a`,
                  boxShadow: `0 0 24px ${c.color}66, inset 0 0 12px ${c.color}33`,
                }}
              >
                <c.Icon size={28} style={{ color: c.color, filter: `drop-shadow(0 0 6px ${c.color})` }} />
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: c.color }}>
                {c.title}
              </h3>
              <p className="text-sm leading-relaxed text-secondary">{c.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="text-center"
            >
              <div
                className="text-4xl md:text-5xl font-black"
                style={{ color: s.color, textShadow: `0 0 18px ${s.color}, 0 0 36px ${s.color}88` }}
              >
                {s.num}
              </div>
              <div className="mt-2 text-xs md:text-sm uppercase tracking-wider text-secondary">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
