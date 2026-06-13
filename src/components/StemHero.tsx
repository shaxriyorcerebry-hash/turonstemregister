import { motion } from "framer-motion";
import { Atom, Cpu, Cog, Sigma } from "lucide-react";

const letters = [
  {
    letter: "S",
    name: "Science",
    sub: "Tabiat sirlarini kashf et",
    color: "#00E5FF",
    Icon: Atom,
  },
  {
    letter: "T",
    name: "Technology",
    sub: "Kelajak texnologiyalarini yasat",
    color: "#B24BF3",
    Icon: Cpu,
  },
  {
    letter: "E",
    name: "Engineering",
    sub: "Inshootlar va tizimlar qur",
    color: "#00E676",
    Icon: Cog,
  },
  {
    letter: "M",
    name: "Mathematics",
    sub: "Mantiq va raqamlar olamida",
    color: "#FF9100",
    Icon: Sigma,
  },
];

export function StemHero() {
  return (
    <section className="relative z-10 px-6 pt-24 pb-20 md:pt-32 md:pb-28">
      <div className="mx-auto max-w-6xl text-center">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm font-medium uppercase tracking-[0.4em] text-secondary"
        >
          STEM Maktabi
        </motion.p>

        <div className="mb-12 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4 md:gap-8">
          {letters.map((l, i) => (
            <motion.div
              key={l.letter}
              initial={{ opacity: 0, y: -120, rotate: -10 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{
                delay: 0.2 + i * 0.18,
                type: "spring",
                stiffness: 140,
                damping: 12,
              }}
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
              <div className="relative mt-2 min-h-[2.5rem] text-sm text-secondary">
                {l.sub}
              </div>
              <div className="relative mt-4 flex justify-center">
                <l.Icon size={32} style={{ color: l.color, filter: `drop-shadow(0 0 8px ${l.color})` }} />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.7 }}
          className="mx-auto max-w-3xl text-base md:text-xl text-secondary"
        >
          Farzandingizni kelajakka tayyorlaymiz — fan, texnologiya, muhandislik va matematika orqali
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-10"
        >
          <a
            href="#register"
            className="btn-glow inline-flex items-center gap-2 rounded-full px-8 py-4 text-base md:text-lg font-bold text-[#0A1628] transition-transform hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #00E5FF, #90CAF9)",
            }}
          >
            STEM Fair'ga ro'yxatdan o't →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
