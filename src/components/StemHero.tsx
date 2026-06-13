import { motion } from "framer-motion";
import { Atom, Cpu, Cog, Sigma } from "lucide-react";
import logoAsset from "@/assets/turon-logo.png.asset.json";

const letters = [
  { letter: "S", name: "Science", sub: "Tabiat sirlarini kashf et", color: "#00E5FF", Icon: Atom },
  { letter: "T", name: "Technology", sub: "Kelajak texnologiyalarini yasat", color: "#B24BF3", Icon: Cpu },
  { letter: "E", name: "Engineering", sub: "Inshootlar va tizimlar qur", color: "#00E676", Icon: Cog },
  { letter: "M", name: "Mathematics", sub: "Mantiq va raqamlar olamida", color: "#FF9100", Icon: Sigma },
];

const stats = [
  { num: "150+", label: "Ilmiy loyihalar", color: "#00E5FF" },
  { num: "500+", label: "Bitiruvchilar", color: "#B24BF3" },
  { num: "20+", label: "Xalqaro mukofotlar", color: "#00E676" },
  { num: "95%", label: "Oliy ta'limga kirish", color: "#FF9100" },
];

export function StemHero() {
  return (
    <section className="relative px-4 sm:px-6 pt-24 sm:pt-32 pb-16 sm:pb-24 md:pt-40 md:pb-28 overflow-hidden">
      <img
        src={logoAsset.url}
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
          className="mb-4 text-xs sm:text-sm font-medium uppercase tracking-[0.3em] sm:tracking-[0.4em] text-secondary"
        >
          STEM Maktabi
        </motion.p>

        <div className="mb-12 sm:mb-16 grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-4 md:gap-8">
          {letters.map((l, i) => (
            <motion.div
              key={l.letter}
              initial={{ opacity: 0, y: -120, rotate: -10 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.2 + i * 0.18, type: "spring", stiffness: 140, damping: 12 }}
              whileHover={{ scale: 1.06, y: -6 }}
              whileTap={{ scale: 0.98 }}
              className="group relative cursor-pointer rounded-2xl sm:rounded-3xl border p-4 sm:p-6 md:p-8 backdrop-blur-sm transition-all active:scale-95"
              style={{
                background: "linear-gradient(160deg, rgba(13,31,60,0.95), rgba(10,22,40,0.95))",
                borderColor: `${l.color}55`,
                boxShadow: `0 0 24px ${l.color}33, inset 0 0 30px ${l.color}11`,
              }}
            >
              <div
                className="absolute inset-0 rounded-2xl sm:rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-active:opacity-100"
                style={{ boxShadow: `0 0 50px ${l.color}, inset 0 0 40px ${l.color}33` }}
              />
              <div
                className="relative text-[64px] sm:text-[96px] md:text-[128px] font-black leading-none"
                style={{ color: l.color, textShadow: `0 0 24px ${l.color}, 0 0 48px ${l.color}88` }}
              >
                {l.letter}
              </div>
              <div className="relative mt-2 text-base sm:text-xl font-bold" style={{ color: l.color }}>
                {l.name}
              </div>
              <div className="relative mt-2 min-h-[2.5rem] text-xs sm:text-sm text-secondary">{l.sub}</div>
              <div className="relative mt-3 sm:mt-4 flex justify-center">
                <l.Icon className="h-6 w-6 sm:h-8 sm:w-8" style={{ color: l.color, filter: `drop-shadow(0 0 8px ${l.color})` }} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Two-column: STEM nima? + Cambridge */}
        <div className="mb-12 sm:mb-16 grid gap-8 md:gap-10 md:grid-cols-2 text-left">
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
                className="text-3xl sm:text-4xl md:text-5xl font-black"
                style={{ color: s.color, textShadow: `0 0 18px ${s.color}, 0 0 36px ${s.color}88` }}
              >
                {s.num}
              </div>
              <div className="mt-2 text-[10px] sm:text-xs md:text-sm uppercase tracking-wider text-secondary">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
