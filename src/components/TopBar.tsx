import {useState} from 'react';
import {Menu, X} from 'lucide-react';

interface TopBarProps {
  onJumpToSimulator: () => void;
}

const NAV_LINKS = [
  {href: '#diagnostico', label: 'Diagnóstico'},
  {href: '#link-funnel', label: 'Link & Bio'},
  {href: '#conteudo', label: 'Conteúdo'},
  {href: '#plano-30-dias', label: 'Plano 30 Dias'},
  {href: '#kpis', label: 'KPIs'},
];

export function TopBar({onJumpToSimulator}: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0D0D0E]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#topo"
          className="font-display text-lg font-bold tracking-tight text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69F24] rounded"
        >
          Doquinhas Bar
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#A39E93]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F4F1EA] hover:underline underline-offset-4 decoration-[#E69F24] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69F24] rounded py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJumpToSimulator}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold bg-[#E69F24] text-[#0D0D0E] rounded-lg hover:bg-[#f0ad37] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Simular Link da Bio
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F4F1EA] hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#151517] px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 text-sm font-medium text-[#F4F1EA] hover:bg-white/5 rounded-lg"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onJumpToSimulator();
            }}
            className="w-full mt-2 px-4 py-2.5 text-sm font-semibold bg-[#E69F24] text-[#0D0D0E] rounded-lg cursor-pointer"
          >
            Simular Link da Bio
          </button>
        </div>
      )}
    </header>
  );
}
