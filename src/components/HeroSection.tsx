import {ArrowDownRight, MapPin} from 'lucide-react';
import {IMAGES, PROFILE_META} from '../data/strategyData';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  completedTasksCount: number;
  totalTasksCount: number;
}

export function HeroSection({
  completedTasksCount,
  totalTasksCount,
}: HeroSectionProps) {
  return (
    <section id="topo" className="pt-10 pb-14 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Clean unboxed metadata bar */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A39E93] mb-6">
          <span className="text-[#E69F24] font-medium">
            Plano de Crescimento {PROFILE_META.handle}
          </span>
          <span aria-hidden="true">·</span>
          <span>Preparado para {PROFILE_META.owners}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#A39E93]" aria-hidden="true" />
            {PROFILE_META.address}
          </span>
          <span aria-hidden="true">·</span>
          <span>{PROFILE_META.founded}</span>
        </div>

        {/* 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#151517] border border-white/10 rounded-xl p-6 sm:p-8">
            <div>
              <h1
                className="font-display font-bold tracking-tight text-[#F4F1EA] leading-[1.08] text-balance"
                style={{fontSize: 'clamp(2.15rem, 3.8vw, 3.45rem)'}}
              >
                Do mural de panfletos digitais à vitrine de desejo e reservas.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#D1CCC0] leading-relaxed max-w-2xl">
                O Doquinhas Bar une história real em Varginha desde 1971 e gestão próxima de{' '}
                <span className="text-[#F4F1EA] font-medium">João Pedro &amp; Brenda</span>.
                Este plano reorganiza o funil da bio, enxuga os destaques e substitui flyers
                estáticos por desejo sensorial, prova social e reservas recorrentes de
                aniversariantes.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
                <div>
                  <p className="text-xs font-medium text-[#E69F24]">
                    Ativo 1 · Legitimidade e Gestão
                  </p>
                  <p className="mt-1 text-sm text-[#A39E93] leading-relaxed">
                    Casa tradicional desde 1971 sob liderança humana e reconhecida pelos
                    clientes locais há 5 anos.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#E69F24]">
                    Ativo 2 · Versatilidade de Experiência
                  </p>
                  <p className="mt-1 text-sm text-[#A39E93] leading-relaxed">
                    Quinta e sexta de bar, chopp Krug, sinuca e karaokê; sábados com festas
                    segmentadas de alta energia.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#plano-30-dias"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#E69F24] text-[#0D0D0E] rounded-lg hover:bg-[#f0ad37] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Executar Plano de 30 Dias
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#diagnostico"
                className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-[#F4F1EA] border border-white/15 rounded-lg hover:bg-white/5 transition-colors whitespace-nowrap shrink-0"
              >
                Ver Auditoria da Bio
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-0 rounded-xl overflow-hidden border border-white/10 bg-[#151517]">
            <ResilientImage
              src={IMAGES.heroChopp}
              alt="Chopp Krug gelado com colarinho cremoso no balcão de madeira do bar com sinuca ao fundo"
              fallbackTitle="Atmosfera Doquinhas Bar"
              className="w-full h-full lg:h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0E]/90 via-[#0D0D0E]/25 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6">
              <p className="text-xs text-[#E69F24] font-medium">
                Diagnóstico Central
              </p>
              <p className="mt-1 text-sm text-[#F4F1EA] leading-snug">
                Substituir flyers com excesso de texto por vídeos curtos de 7–15s que
                despertam sede, fome e vontade imediata de ir hoje.
              </p>
            </div>
          </div>
        </div>

        {/* Full-width 4-column baseline strip below the hero split */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#151517] border border-white/10 rounded-xl p-5">
            <p className="text-xs text-[#A39E93]">Base Atual no Instagram</p>
            <p className="mt-1.5 font-mono-tabular text-2xl font-medium text-[#F4F1EA]">
              {PROFILE_META.followers}
            </p>
            <p className="mt-1 text-xs text-[#A39E93]">Seguidores em {PROFILE_META.handle}</p>
          </div>

          <div className="bg-[#151517] border border-white/10 rounded-xl p-5">
            <p className="text-xs text-[#A39E93]">Acervo Publicado</p>
            <p className="mt-1.5 font-mono-tabular text-2xl font-medium text-[#F4F1EA]">
              {PROFILE_META.postsCount}
            </p>
            <p className="mt-1 text-xs text-[#A39E93]">Publicações com uso de Collabs</p>
          </div>

          <div className="bg-[#151517] border border-white/10 rounded-xl p-5">
            <p className="text-xs text-[#A39E93]">Enxugamento de Destaques</p>
            <p className="mt-1.5 font-mono-tabular text-2xl font-medium text-[#E69F24]">
              13 → 6
            </p>
            <p className="mt-1 text-xs text-[#A39E93]">Destaques fixos essenciais</p>
          </div>

          <div className="bg-[#151517] border border-white/10 rounded-xl p-5">
            <p className="text-xs text-[#A39E93]">Progresso do Plano 30 Dias</p>
            <p className="mt-1.5 font-mono-tabular text-2xl font-medium text-[#F4F1EA]">
              {completedTasksCount}/{totalTasksCount}
            </p>
            <p className="mt-1 text-xs text-[#A39E93]">Entregas marcadas como concluídas</p>
          </div>
        </div>
      </div>
    </section>
  );
}
