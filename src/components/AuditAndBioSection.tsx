import {useState} from 'react';
import {Check, Copy, RotateCcw} from 'lucide-react';
import {
  BIO_COMPARISON,
  CURRENT_HIGHLIGHTS_TO_ARCHIVE,
  FIXED_HIGHLIGHTS,
  PINNED_POSTS,
} from '../data/strategyData';

export function AuditAndBioSection() {
  const [bioDraft, setBioDraft] = useState(BIO_COMPARISON.recommendedBio);
  const [copiedBio, setCopiedBio] = useState(false);
  const [selectedHighlightId, setSelectedHighlightId] = useState(
    FIXED_HIGHLIGHTS[0].id,
  );
  const [showArchivedList, setShowArchivedList] = useState(false);

  const selectedHighlight =
    FIXED_HIGHLIGHTS.find((item) => item.id === selectedHighlightId) ||
    FIXED_HIGHLIGHTS[0];

  const handleCopyBio = async () => {
    try {
      await navigator.clipboard.writeText(bioDraft);
      setCopiedBio(true);
      setTimeout(() => setCopiedBio(false), 2200);
    } catch {
      setCopiedBio(false);
    }
  };

  return (
    <section id="diagnostico" className="py-16 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#E69F24]">
              01. Auditoria de Perfil &amp; Vitrine
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F1EA] text-balance">
              Primeira impressão do visitante em 5 segundos
            </h2>
          </div>
          <p className="text-sm text-[#A39E93] max-w-md">
            O que funciona hoje: foto de perfil com alto contraste, endereço completo e
            Collabs ativas com produtoras e DJs locais.
          </p>
        </div>

        {/* Bio Audit & Live Copy Editor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-[#151517] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F4F1EA]">
                Gargalos identificados na Bio atual
              </h3>
              <p className="mt-1 text-sm text-[#A39E93]">
                Três ajustes imediatos que destravam clareza e reservas de mesa.
              </p>

              <div className="mt-6 divide-y divide-white/10">
                {BIO_COMPARISON.currentIssues.map((item, idx) => (
                  <div key={item.issue} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-[#F4F1EA]">
                        0{idx + 1}. {item.issue}
                      </span>
                      <span className="text-xs text-[#F87171]">Corrigir</span>
                    </div>
                    <p className="mt-1 text-sm text-[#A39E93] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-[#A39E93]">
              A oferta de Open Chopp grátis para aniversariantes passa a ficar visível logo
              na quarta linha da bio, acima do link de reserva.
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#151517] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#F4F1EA]">
                    Proposta de Nova Bio (pronta para copiar)
                  </h3>
                  <p className="text-xs text-[#A39E93] mt-0.5">
                    Você pode editar o texto abaixo antes de copiar para o Instagram.
                  </p>
                </div>
                <span className="font-mono-tabular text-xs text-[#A39E93]">
                  {bioDraft.length}/150 caracteres
                </span>
              </div>

              <textarea
                value={bioDraft}
                onChange={(e) => setBioDraft(e.target.value)}
                rows={6}
                aria-label="Editor da nova bio do Instagram"
                className="mt-4 w-full bg-[#0D0D0E] border border-white/15 rounded-lg p-4 text-sm text-[#F4F1EA] leading-relaxed focus:outline-none focus:border-[#E69F24] resize-y"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setBioDraft(BIO_COMPARISON.recommendedBio)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#A39E93] hover:text-[#F4F1EA] border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Restaurar texto sugerido
              </button>

              <button
                type="button"
                onClick={handleCopyBio}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#E69F24] text-[#0D0D0E] rounded-lg hover:bg-[#f0ad37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedBio ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    Bio copiada
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    Copiar Bio
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Highlights Consolidation (13 -> 6) */}
        <div className="bg-[#151517] border border-white/10 rounded-xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#F4F1EA]">
                Destaques: enxugar de 13 para 6 fixos
              </h3>
              <p className="mt-1 text-sm text-[#A39E93]">
                Manter a identidade minimalista preto e branco, removendo eventos antigos que
                empurram informações essenciais para fora da tela inicial.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowArchivedList((prev) => !prev)}
              className="inline-flex items-center px-4 py-2 text-xs font-medium text-[#F4F1EA] border border-white/15 rounded-lg hover:bg-white/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showArchivedList
                ? 'Ocultar itens arquivados'
                : 'Ver 7 destaques para arquivar'}
            </button>
          </div>

          {showArchivedList && (
            <div className="mt-5 p-4 bg-[#0D0D0E] border border-white/10 rounded-lg">
              <p className="text-xs font-medium text-[#F87171]">
                Arquivar do perfil (mantendo salvos apenas no arquivo interno do Instagram):
              </p>
              <p className="mt-2 text-sm text-[#A39E93]">
                {CURRENT_HIGHLIGHTS_TO_ARCHIVE.join(' · ')}
              </p>
            </div>
          )}

          {/* Interactive 6-Highlight Selector */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {FIXED_HIGHLIGHTS.map((highlight) => {
              const isSelected = highlight.id === selectedHighlight.id;
              return (
                <button
                  key={highlight.id}
                  type="button"
                  onClick={() => setSelectedHighlightId(highlight.id)}
                  className={`flex flex-col items-center text-center p-4 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0D0D0E] border-[#E69F24]'
                      : 'bg-[#0D0D0E]/60 border-white/10 hover:border-white/25'
                  }`}
                >
                  {/* Minimalist B&W Cover Simulation */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-mono-tabular text-xs font-medium border ${
                      isSelected
                        ? 'bg-[#F4F1EA] text-[#0D0D0E] border-[#E69F24]'
                        : 'bg-[#151517] text-[#F4F1EA] border-white/25'
                    }`}
                  >
                    {highlight.order}
                  </div>
                  <span className="mt-3 text-sm font-medium text-[#F4F1EA] whitespace-nowrap">
                    {highlight.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Highlight Blueprint */}
          <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs text-[#A39E93]">
                <span className="text-[#E69F24] font-medium">
                  Destaque {selectedHighlight.order}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedHighlight.cadence}</span>
              </div>
              <h4 className="mt-1 font-display text-xl font-semibold text-[#F4F1EA]">
                {selectedHighlight.title}
              </h4>
              <p className="mt-2 text-sm text-[#D1CCC0] leading-relaxed">
                {selectedHighlight.purpose}
              </p>
              <p className="mt-3 text-xs text-[#A39E93]">
                Substitui/consolida: {selectedHighlight.replaces.join(' · ')}
              </p>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#A39E93] mb-3">
                Sequência recomendada de Stories neste destaque
              </p>
              <ul className="space-y-2.5">
                {selectedHighlight.slidesPlan.map((slide, idx) => (
                  <li
                    key={slide}
                    className="flex items-start gap-3 text-sm text-[#F4F1EA] bg-[#0D0D0E] border border-white/10 rounded-lg px-4 py-3"
                  >
                    <span className="font-mono-tabular text-xs text-[#E69F24] mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{slide}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 3 Pinned Posts */}
        <div>
          <div className="mb-6">
            <h3 className="font-display text-xl font-semibold text-[#F4F1EA]">
              Os 3 Posts Fixados: o &ldquo;trailer&rdquo; do Doquinhas no topo do feed
            </h3>
            <p className="mt-1 text-sm text-[#A39E93]">
              Os três primeiros quadrados respondem quem vocês são, como é a noite e como
              comemorar aniversário na casa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PINNED_POSTS.map((post) => (
              <article
                key={post.slot}
                className="bg-[#151517] border border-white/10 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#A39E93] font-mono-tabular">
                      {post.slot} · {post.format}
                    </span>
                    <span
                      className={`font-medium ${
                        post.status === 'Manter' ? 'text-[#4ADE80]' : 'text-[#E69F24]'
                      }`}
                    >
                      {post.status}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-lg font-semibold text-[#F4F1EA] leading-snug">
                    {post.title}
                  </h4>
                  <p className="mt-2 text-sm text-[#D1CCC0] leading-relaxed">
                    {post.objective}
                  </p>
                </div>

                <p className="mt-5 pt-4 border-t border-white/10 text-xs text-[#A39E93] leading-relaxed">
                  {post.scriptNotes}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
