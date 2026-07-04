import { ReactNode } from "react";

interface PublicLayoutProps {
  currentTab: string;
  setTab: (tab: string) => void;
  children: ReactNode;
}

const navItems = [
  { path: "/", label: "Beranda" },
  { path: "/daftar", label: "Pendaftaran Peserta", blink: true },
  { path: "/pengumuman", label: "Pengumuman" },
  { path: "/agenda", label: "Agenda" },
  { path: "/tata-tertib", label: "Tata Tertib" },
  { path: "/dokumen", label: "Dokumen" },
  { path: "/lpj", label: "LPJ" },
  { path: "/kuorum", label: "Kuorum", live: true },
  { path: "/hasil", label: "Hasil Pemilihan", live: true },
];

export default function PublicLayout({ currentTab, setTab, children }: PublicLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <header className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between py-3 gap-3">

            {/* Brand */}
            <div
              className="flex items-center gap-3 cursor-pointer shrink-0"
              onClick={() => setTab('/')}
            >
              <img
                src="/logo-peradi-icon.png"
                alt="PERADI SAI"
                className="h-10 w-10 object-contain"
              />
              <div className="leading-snug">
                <p className="text-base font-bold text-accent tracking-wide">DPC PERADI SAI Medan</p>
                <p className="text-xs font-medium opacity-70 tracking-widest uppercase">Sistem eMuscab 2026</p>
              </div>
            </div>

            {/* Nav */}
            <nav className="flex flex-wrap justify-center gap-1.5">
              {navItems.map((item) => {
                const isActive = currentTab === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => setTab(item.path)}
                    className={`
                      relative flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium border transition-all duration-200
                      ${isActive
                        ? "bg-accent text-primary border-accent shadow-sm"
                        : "bg-white/10 text-primary-foreground border-white/20 hover:bg-white/20 hover:border-white/40"
                      }
                      ${item.blink && !isActive ? "nav-blink" : ""}
                    `}
                  >
                    {item.live && (
                      <span className="flex h-2 w-2 shrink-0">
                        <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-red-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                      </span>
                    )}
                    {item.label}
                  </button>
                );
              })}
            </nav>

          </div>
        </div>
      </header>

      {/* Tagline banner */}
      <div className="bg-gradient-to-r from-primary/5 via-accent/10 to-primary/5 border-b border-accent/20 py-3 px-4 text-center">
        <p className="tagline-font text-primary/85 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
          "Menyelenggarakan Musyawarah Cabang II Tahun 2026 yang bermartabat, profesional,
          dan berintegritas untuk kemajuan organisasi advokat di Kota Medan"
        </p>
      </div>

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      <footer className="bg-primary text-primary-foreground py-8 border-t-4 border-accent">
        <div className="container mx-auto px-4 text-center space-y-1">
          <p className="text-sm opacity-75">Dewan Pimpinan Cabang</p>
          <p className="text-sm opacity-75">Perhimpunan Advokat Indonesia | Suara Advokat Indonesia</p>
          <p className="text-sm font-semibold text-accent">Medan</p>

          <div className="border-t border-white/10 pt-5 mt-4 space-y-1.5">
            <p className="font-bold text-accent text-base tracking-wide">Sistem eMuscab 2026</p>
            <p className="text-sm opacity-75">
              Dikembangkan oleh <strong className="text-white">Irwan, S.H.</strong> berkolaborasi dengan{" "}
              <strong className="text-white">Replit</strong> © 2026
            </p>
            <p className="text-sm opacity-60">Hak Cipta dan Hak Kekayaan Intelektual dilindungi Undang-Undang</p>
          </div>

          <div className="pt-5 mt-2 border-t border-white/10">
            <button
              onClick={() => window.location.href = '/admin'}
              className="text-xs text-white/40 hover:text-accent transition-colors underline underline-offset-2"
            >
              Login Admin
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
