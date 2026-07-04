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
          <div className="flex flex-col md:flex-row items-center justify-between py-4">
            <div className="flex items-center gap-4 mb-4 md:mb-0 cursor-pointer" onClick={() => setTab('/')}>
              <img
                src="/logo-peradi.png"
                alt="PERADI SAI Logo"
                className="h-12 w-auto object-contain"
              />
              <div>
                <h1 className="text-xl font-bold font-serif text-accent">MUSCAB II PERADI SAI</h1>
                <p className="text-sm opacity-90">DPC Medan, 25 Juli 2026</p>
              </div>
            </div>
            <nav className="flex flex-wrap justify-center gap-1 md:gap-2">
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  variant={currentTab === item.path ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setTab(item.path)}
                  className={`text-sm ${
                    currentTab === item.path 
                      ? "bg-accent text-primary hover:bg-accent/90" 
                      : "text-primary-foreground hover:bg-primary-foreground/10 hover:text-accent"
                  }`}
                >
                  {item.label}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.location.href = '/admin'}
                className="ml-2 bg-transparent text-accent border-accent hover:bg-accent hover:text-primary"
              >
                Login Admin
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      <footer className="bg-primary text-primary-foreground py-8 border-t-4 border-accent">
        <div className="container mx-auto px-4 text-center">
          <div className="font-serif text-xl text-accent mb-4">
            DPC PERADI SAI Medan
          </div>
          <p className="text-sm opacity-80 max-w-2xl mx-auto mb-6">
            Menyelenggarakan Musyawarah Cabang II Tahun 2026 yang bermartabat, profesional, dan berintegritas untuk kemajuan organisasi advokat di Kota Medan.
          </p>
          <div className="text-sm opacity-70 border-t border-primary-foreground/20 pt-6 space-y-1">
            <p>Dikembangkan oleh Irwan, S.H. berkolaborasi dengan Replit © 2026</p>
            <p>Hak Cipta dan Hak Kekayaan Intelektual dilindungi Undang-Undang</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
