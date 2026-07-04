import { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface PublicLayoutProps {
  currentTab: string;
  setTab: (tab: string) => void;
  children: ReactNode;
}

const navItems = [
  { path: "/", label: "Beranda" },
  { path: "/daftar", label: "Pendaftaran" },
  { path: "/pengumuman", label: "Pengumuman" },
  { path: "/agenda", label: "Agenda" },
  { path: "/tata-tertib", label: "Tata Tertib" },
  { path: "/dokumen", label: "Dokumen" },
  { path: "/lpj", label: "LPJ" },
  { path: "/kuorum", label: "Kuorum" },
  { path: "/hasil", label: "Hasil Pemilihan" },
];

export default function PublicLayout({ currentTab, setTab, children }: PublicLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <header className="bg-primary text-primary-foreground shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between py-3 gap-3">
            <div className="flex items-center gap-3 cursor-pointer shrink-0" onClick={() => setTab('/')}>
              <img
                src="/logo-peradi-icon.png"
                alt="PERADI SAI Logo"
                className="h-10 w-10 object-contain rounded"
              />
              <div className="leading-tight">
                <p className="text-xs opacity-75 uppercase tracking-wider">Dewan Pimpinan Cabang</p>
                <p className="text-xs opacity-85">Perhimpunan Advokat Indonesia | Suara Advokat Indonesia</p>
                <p className="text-sm font-bold text-accent">Medan</p>
              </div>
            </div>
            <nav className="flex flex-wrap justify-center gap-1">
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  variant={currentTab === item.path ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setTab(item.path)}
                  className={`text-xs px-2 ${
                    currentTab === item.path
                      ? "bg-accent text-primary hover:bg-accent/90"
                      : "text-primary-foreground hover:bg-primary-foreground/10 hover:text-accent"
                  }`}
                >
                  {item.label}
                </Button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <div className="bg-primary/10 border-b border-primary/20 py-3 text-center px-4">
        <p
          className="text-primary text-sm md:text-base italic max-w-3xl mx-auto"
          style={{ fontFamily: "'Monotype Corsiva', 'URW Chancery L', 'Apple Chancery', cursive" }}
        >
          Menyelenggarakan Musyawarah Cabang II Tahun 2026 yang bermartabat, profesional,
          dan berintegritas untuk kemajuan organisasi advokat di Kota Medan
        </p>
      </div>

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      <footer className="bg-primary text-primary-foreground py-8 border-t-4 border-accent">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-4 space-y-0.5">
            <p className="text-sm opacity-80">Dewan Pimpinan Cabang</p>
            <p className="text-sm opacity-80">Perhimpunan Advokat Indonesia | Suara Advokat Indonesia</p>
            <p className="text-sm font-semibold text-accent">Medan</p>
          </div>
          <div className="text-sm opacity-70 border-t border-primary-foreground/20 pt-5 space-y-1.5">
            <p className="font-bold text-accent text-base">Sistem eMuscab 2026</p>
            <p>
              Dikembangkan oleh <strong>Irwan, S.H.</strong> berkolaborasi dengan <strong>Replit</strong> © 2026
            </p>
            <p>Hak Cipta dan Hak Kekayaan Intelektual dilindungi Undang-Undang</p>
          </div>
          <div className="mt-6 pt-4 border-t border-primary-foreground/10">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.href = '/admin'}
              className="bg-transparent text-accent border-accent hover:bg-accent hover:text-primary"
            >
              Login Admin
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
