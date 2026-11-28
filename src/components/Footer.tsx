import {PROFILE_META} from '../data/strategyData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0D0D0E] py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A39E93]">
        <div>
          <p className="font-display text-sm font-semibold text-[#F4F1EA]">
            Doquinhas Bar · {PROFILE_META.handle}
          </p>
          <p className="mt-1">
            {PROFILE_META.address} · {PROFILE_META.founded}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a href="#diagnostico" className="hover:text-[#F4F1EA] transition-colors">
            Diagnóstico
          </a>
          <a href="#link-funnel" className="hover:text-[#F4F1EA] transition-colors">
            Link &amp; Bio
          </a>
          <a href="#conteudo" className="hover:text-[#F4F1EA] transition-colors">
            Conteúdo
          </a>
          <a href="#plano-30-dias" className="hover:text-[#F4F1EA] transition-colors">
            Plano 30 Dias
          </a>
          <a href="#kpis" className="hover:text-[#F4F1EA] transition-colors">
            KPIs
          </a>
        </div>
      </div>
    </footer>
  );
}
