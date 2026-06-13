import logoAsset from "@/assets/turon-logo.png.asset.json";

export function SiteHeader() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b"
      style={{
        background: "rgba(10, 22, 40, 0.85)",
        borderColor: "rgba(144, 202, 249, 0.15)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center md:justify-start px-4 sm:px-6 py-2 sm:py-3">
        <img
          src={logoAsset.url}
          alt="Turon Xalqaro Maktabi"
          className="h-[50px] sm:h-[70px] md:h-[80px] w-auto object-contain"
        />
      </div>
    </header>
  );
}
