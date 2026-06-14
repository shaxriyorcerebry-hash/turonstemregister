import { createFileRoute } from "@tanstack/react-router";
import { FloatingDecor, Starfield } from "@/components/FloatingDecor";
import { StemHero } from "@/components/StemHero";
import { PracticalWorks } from "@/components/PracticalWorks";
import { RegistrationSection } from "@/components/RegistrationSection";
import { SiteHeader } from "@/components/SiteHeader";
import shieldAsset from "@/assets/turon-shield.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "STEM Maktabi — Kelajak ilmiy ta'limi" },
      {
        name: "description",
        content:
          "Farzandingizni kelajakka tayyorlang: fan, texnologiya, muhandislik va matematika. STEM Fair'ga ro'yxatdan o'ting.",
      },
      { property: "og:title", content: "STEM Maktabi — Kelajak ilmiy ta'limi" },
      {
        property: "og:description",
        content:
          "Iqtidorli o'quvchilar uchun STEM ta'lim platformasi. Amaliy loyihalar, olimpiadalar va innovatsiyalar.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0A1628] text-white">
      {/* Global fixed background logo — visible across the entire page on all devices */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${shieldAsset.url})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center center",
          backgroundSize: "contain",
          backgroundColor: "#0A1628",
          opacity: 0.12,
        }}
      />
      <SiteHeader />
      <Starfield />
      <FloatingDecor />
      <div className="relative z-10">
        <StemHero />
        <PracticalWorks />
        <RegistrationSection />
      </div>
    </main>
  );
}
