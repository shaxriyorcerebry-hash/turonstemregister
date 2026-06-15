import { motion } from "framer-motion";
import { Atom, Cpu, Cog, Sigma, Lightbulb, Rocket, Users } from "lucide-react";

const letters = [
  { letter: "S", name: "Science", sub: "Tabiat sirlarini kashf et", color: "#00E5FF", Icon: Atom },
  { letter: "T", name: "Technology", sub: "Kelajak texnologiyalarini yasat", color: "#B24BF3", Icon: Cpu },
  { letter: "E", name: "Engineering", sub: "Inshootlar va tizimlar qur", color: "#00E676", Icon: Cog },
  { letter: "M", name: "Mathematics", sub: "Mantiq va raqamlar olamida", color: "#FF9100", Icon: Sigma },
];

const infoCards = [
  {
    title: "Tanqidiy Fikrlash",
    desc: "STEM ta'limi o'quvchilarda muammolarga ijodiy yondashuv va mantiqiy fikrlash ko'nikmalarini rivojlantiradi. Har bir savol yangi kashfiyotga eshik ochadi.",
    color: "#00E5FF",
    Icon: Lightbulb,
  },
  {
    title: "Kelajak Kasblari",
    desc: "Dunyodagi eng talab yuqori kasblarning 80% dan ko'prog'i STEM sohalari bilan bog'liq. Dasturchi, muhandis, data scientist, biotexnolog — bular kelajak kasblari.",
    color: "#B24BF3",
    Icon: Rocket,
  },
  {
    title: "Jamoa Ishlash",
    desc: "STEM loyihalari doimo jamoa bo'lib ishlashni talab qiladi. O'quvchilar birgalikda loyiha yaratib, muloqot va hamkorlik ko'nikmalarini oshiradilar.",
    color: "#00E676",
    Icon: Users,
  },
];

const scrollToRegister = () => {
  document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
};

export function StemHero() {
  return (
    <section className="relative px-4 sm:px-6 pt-24 sm:pt-32 pb-16 sm:pb-24 md:pt-40 md:pb-28 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-xs sm:text-sm font-medium uppercase tracking-[0.3em] sm:tracking-[0.4em] text-secondary"
        >
          STEM Maktabi
        </motion.p>

        <div className="mb-10 sm:mb-12 grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-4 md:gap-8">
          {letters.map((l, i) => (
            <motion.div
              key={l.letter}
              initial={{ opacity: 0, y: -120, rotate: -10 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.2 + i * 0.18, type: "spring", stiffness: 140, damping: 12 }}
              className="relative rounded-2xl sm:rounded-3xl border p-4 sm:p-6 md:p-8 backdrop-blur-sm"
              style={{
                background: "linear-gradient(160deg, rgba(13,31,60,0.95), rgba(10,22,40,0.95))",
                borderColor: `${l.color}55`,
                boxShadow: `0 0 24px ${l.color}33, inset 0 0 30px ${l.color}11`,
              }}
            >
              <div
                className="relative text-[64px] sm:text-[96px] md:text-[128px] font-black leading-none"
                style={{ color: l.color }}
              >
                {l.letter}
              </div>
              <div className="relative mt-2 text-base sm:text-xl font-bold" style={{ color: l.color }}>
                {l.name}
              </div>
              <div className="relative mt-2 min-h-[2.5rem] text-xs sm:text-sm text-secondary">{l.sub}</div>
              <div className="relative mt-3 sm:mt-4 flex justify-center">
                <l.Icon className="h-6 w-6 sm:h-8 sm:w-8" style={{ color: l.color }} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA button right under the STEM letters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mb-12 sm:mb-16 flex justify-center"
        >
          <button
            type="button"
            onClick={scrollToRegister}
            className="btn-glow w-full sm:w-auto rounded-full px-8 sm:px-12 py-4 min-h-[52px] text-base sm:text-lg font-bold text-[#00E5FF] border-2 border-[#00E5FF] bg-[#0A1628]/80 backdrop-blur-sm transition-transform hover:scale-[1.04] active:scale-[0.97]"
            style={{ textShadow: "0 0 12px rgba(0,229,255,0.8)" }}
          >
            Ro'yxatdan O'tish →
          </button>
        </motion.div>

        {/* Two-column: STEM nima? + Cambridge */}
        <div className="grid gap-8 md:gap-10 md:grid-cols-2 text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl border p-6 sm:p-8 backdrop-blur-sm"
            style={{
              background: "linear-gradient(160deg, rgba(13,31,60,0.85), rgba(10,22,40,0.85))",
              borderColor: "rgba(0,229,255,0.35)",
              boxShadow: "0 0 24px rgba(0,229,255,0.18), inset 0 0 28px rgba(0,229,255,0.06)",
            }}
          >
            <h2
              className="glow-text text-2xl sm:text-3xl md:text-4xl font-black mb-4 text-center md:text-left"
              style={{ color: "#00E5FF" }}
            >
              STEM nima?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-secondary">
              STEM — Science (Fan), Technology (Texnologiya), Engineering (Muhandislik) va Mathematics (Matematika) so'zlarining bosh harflaridan tashkil topgan. Bu yo'nalish o'quvchilarga faqat nazariy bilim berish bilan cheklanmay, ularni real hayotiy muammolarni hal etishga o'rgatadi. STEM ta'limi tanqidiy fikrlash, jamoa bo'lib ishlash va innovatsion yondashuvni rivojlantiradi — bular kelajak kasblari uchun zarur ko'nikmalardir.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="rounded-2xl border p-6 sm:p-8 backdrop-blur-sm"
            style={{
              background: "linear-gradient(160deg, rgba(13,31,60,0.85), rgba(10,22,40,0.85))",
              borderColor: "rgba(178,75,243,0.35)",
              boxShadow: "0 0 24px rgba(178,75,243,0.18), inset 0 0 28px rgba(178,75,243,0.06)",
            }}
          >
            <h2
              className="glow-text text-2xl sm:text-3xl md:text-4xl font-black mb-4 text-center md:text-left"
              style={{ color: "#B24BF3" }}
            >
              Cambridge Ta'lim Tizimida STEM
            </h2>
            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-secondary">
              <p>
                Cambridge ta'lim tizimi STEM fanlarini o'quvchining mustaqil fikrlashi va amaliy ko'nikmalari orqali o'rgatadi. Bu tizimda har bir fan bir-biri bilan bog'liq holda o'rgatiladi — masalan, fizika darsida matematika qo'llaniladi, biologiyada kimyo asoslari ishlatiladi.
              </p>
              <p>
                Cambridge IGCSE va A-Level dasturlari o'quvchilarga xalqaro darajada tan olingan bilim beradi. STEM yo'nalishidagi o'quvchilar Oxford, Cambridge, MIT kabi dunyoning eng nufuzli universitetlariga kirish imkoniyatiga ega bo'ladilar.
              </p>
              <p>
                Cambridge metodikasida o'quvchilar faqat imtihon uchun emas, balki hayot uchun o'rganadilar. Loyiha asosidagi ta'lim (Project-Based Learning) orqali o'quvchilar haqiqiy ilmiy tadqiqotlar olib boradilar.
              </p>
            </div>
          </motion.div>
        </div>

        {/* 3 info cards below STEM nima / Cambridge */}
        <div className="mt-10 sm:mt-14 grid gap-6 sm:gap-8 md:grid-cols-3 text-left">
          {infoCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="rounded-2xl border p-6 sm:p-7 backdrop-blur-sm"
              style={{
                background: "linear-gradient(160deg, rgba(13,31,60,0.9), rgba(10,22,40,0.9))",
                borderColor: `${card.color}44`,
                boxShadow: `0 0 20px ${card.color}22, inset 0 0 24px ${card.color}08`,
              }}
            >
              <div
                className="mb-4 inline-flex items-center justify-center rounded-2xl p-3"
                style={{
                  background: `${card.color}15`,
                  boxShadow: `0 0 18px ${card.color}30`,
                }}
              >
                <card.Icon className="h-6 w-6 sm:h-7 sm:w-7" style={{ color: card.color }} />
              </div>
              <h3
                className="mb-3 text-lg sm:text-xl md:text-2xl font-bold"
                style={{ color: card.color }}
              >
                {card.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-secondary">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
