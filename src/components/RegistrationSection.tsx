import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export function RegistrationSection() {
  const [form, setForm] = useState({ first: "", last: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    const { error } = await supabase.from("registrations").insert({
      first_name: form.first.trim(),
      last_name: form.last.trim(),
      phone: form.phone.trim(),
    });
    setLoading(false);
    if (error) {
      toast.error("Xatolik yuz berdi. Iltimos qayta urinib ko'ring.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="register" className="relative z-10 px-4 sm:px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="glow-text text-3xl sm:text-4xl md:text-6xl font-black"
          style={{ color: "#00E5FF" }}
        >
          STEM Fair'ga Ro'yxatdan O'ting
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-4 text-secondary md:text-lg"
        >
          Iqtidorli o'quvchilar uchun — imkoniyat eshiklari ochiq!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-8 sm:mt-12 rounded-2xl sm:rounded-3xl border-2 p-5 sm:p-8 md:p-10 text-left"
          style={{
            borderColor: "rgba(0,229,255,0.45)",
            background: "linear-gradient(160deg, rgba(13,31,60,0.95), rgba(19,40,71,0.95))",
            boxShadow: "0 0 40px rgba(0,229,255,0.3), inset 0 0 40px rgba(0,229,255,0.08)",
          }}
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 14 }}
                className="py-10 text-center"
              >
                <div className="text-6xl">🎉</div>
                <p className="mt-4 text-2xl font-bold text-[#00E676]" style={{ textShadow: "0 0 16px #00E676" }}>
                  Tabriklaymiz!
                </p>
                <p className="mt-2 text-secondary">Arizangiz qabul qilindi</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <Field
                  label="Ismingiz"
                  placeholder="Ism kiriting"
                  value={form.first}
                  onChange={(v) => setForm({ ...form, first: v })}
                />
                <Field
                  label="Familiyangiz"
                  placeholder="Familiya kiriting"
                  value={form.last}
                  onChange={(v) => setForm({ ...form, last: v })}
                />
                <Field
                  label="Telefon raqamingiz"
                  placeholder="+998 __ ___ __ __"
                  value={form.phone}
                  onChange={(v) => setForm({ ...form, phone: v })}
                  type="tel"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-glow mt-2 w-full rounded-full py-4 min-h-[52px] text-base sm:text-lg font-bold text-[#0A1628] transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ background: "linear-gradient(135deg, #00E5FF, #90CAF9)" }}
                >
                  {loading ? "Yuborilmoqda..." : "Ro'yxatdan O'tish →"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-secondary">{label}</span>
      <input
        required
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border bg-[#0A1628] px-4 py-3 min-h-[48px] text-base text-white outline-none transition-all placeholder:text-[#90CAF9]/40 focus:border-[#00E5FF] focus:shadow-[0_0_20px_rgba(0,229,255,0.4)]"
        style={{ borderColor: "rgba(144,202,249,0.25)" }}
      />
    </label>
  );
}
