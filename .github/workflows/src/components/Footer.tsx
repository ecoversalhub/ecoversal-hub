import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Ecoversal Hub" className="h-12 w-12 rounded-full" />
          <div>
            <div className="font-display text-lg">ECOVERSAL <span className="text-gold">Hub</span></div>
            <div className="text-xs uppercase tracking-[0.25em] opacity-60">Pure Herbal Hair Therapy</div>
          </div>
        </div>
        <div className="text-sm opacity-70 text-center">
          © {new Date().getFullYear()} Ecoversal Hub. Crafted with care in Pakistan.
        </div>
      </div>
    </footer>
  );
}
