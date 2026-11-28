import {useState} from 'react';
import {Check, Copy, QrCode} from 'lucide-react';
import {CAPTION_TEMPLATES, CONTENT_PILLARS} from '../data/strategyData';
import {ResilientImage} from './ResilientImage';

type PillarFilter = 'all' | 'sensorial' | 'karaoke' | 'agenda' | 'historia';

export function ContentAndGrowthSection() {
  const [pillarFilter, setPillarFilter] = useState<PillarFilter>('all');
  const [selectedCaptionId, setSelectedCaptionId] = useState(
    CAPTION_TEMPLATES[0].id,
  );
  const [copiedCaption, setCopiedCaption] = useState(false);

  const visiblePillars =
    pillarFilter === 'all'
      ? CONTENT_PILLARS
      : CONTENT_PILLARS.filter((p) => p.id === pillarFilter);

  const activeCaption =
    CAPTION_TEMPLATES.find((c) => c.id === selectedCaptionId) ||
    CAPTION_TEMPLATES[0];

  const fullCaptionText = `${activeCaption.afterHook}\n\n${activeCaption.afterBody}`;

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(fullCaptionText);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2000);
    } catch {
      setCopiedCaption(false);
    }
  };

  return (
    <section id="conteudo" className="py-16 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
        {/* Header & Pillar Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#E69F24]">
              03. Motor de Conteúdo &amp; Crescimento Local
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F1EA] text-balance">
              Vídeos curtos de 7 a 15 segundos e séries previsíveis
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#151517] border border-white/10 rounded-lg self-start">
            {[
              {id: 'all', label: 'Todos os pilares'},
              {id: 'sensorial', label: 'Desejo Sensorial'},
              {id: 'karaoke', label: 'Karaokê'},
              {id: 'agenda', label: 'Agenda'},
              {id: 'historia', label: 'História 1971'},
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPillarFilter(tab.id as PillarFilter)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  pillarFilter === tab.id
                    ? 'bg-[#E69F24] text-[#0D0D0E] font-semibold'
                    : 'text-[#A39E93] hover:text-[#F4F1EA]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Content Pillars Grid */}
        <div
          className={`grid grid-cols-1 ${
            visiblePillars.length === 1 ? 'md:grid-cols-1 max-w-3xl' : 'md:grid-cols-2'
          } gap-6`}
        >
          {visiblePillars.map((pillar, idx) => (
            <article
              key={pillar.id}
              className="bg-[#151517] border border-white/10 rounded-xl overflow-hidden flex flex-col"
            >
              {pillar.imageUrl && (
                <div className="relative h-52 w-full bg-[#0D0D0E]">
                  <ResilientImage
                    src={pillar.imageUrl}
                    alt={pillar.imageAlt || pillar.name}
                    fallbackTitle={pillar.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151517] via-[#151517]/25 to-transparent" />
                  <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-xs">
                    <span className="text-[#E69F24] font-medium">
                      Pilar 0{idx + 1} · {pillar.frequency}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F4F1EA]">
                    {pillar.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#D1CCC0]">{pillar.goal}</p>

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    {pillar.whatToRecord.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-[#A39E93] flex items-start gap-2.5"
                      >
                        <span className="text-[#E69F24] font-mono-tabular text-xs mt-1">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Copywriting Studio: Before vs After */}
        <div className="bg-[#151517] border border-white/10 rounded-xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#F4F1EA]">
                Reestruturação das Legendas: a regra das 2 primeiras linhas
              </h3>
              <p className="mt-1 text-sm text-[#A39E93]">
                Trocar textos genéricos pelo gancho e oferta principal antes do botão
                &ldquo;mais&rdquo;.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CAPTION_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setSelectedCaptionId(tpl.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCaptionId === tpl.id
                      ? 'bg-[#F4F1EA] text-[#0D0D0E] border-[#F4F1EA]'
                      : 'bg-[#0D0D0E] text-[#A39E93] border-white/15 hover:text-[#F4F1EA]'
                  }`}
                >
                  {tpl.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 bg-[#0D0D0E] border border-white/10 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#F87171] font-medium">Modelo antigo (evitar)</span>
                  <span className="text-[#A39E93]">{activeCaption.occasion}</span>
                </div>
                <p className="mt-3 text-sm text-[#A39E93] leading-relaxed italic">
                  &ldquo;{activeCaption.beforeText}&rdquo;
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-white/10 text-xs text-[#A39E93]">
                Frases vagas (&ldquo;ambiente descontraído, música boa&rdquo;) fazem o
                seguidor passar direto pelo post.
              </p>
            </div>

            <div className="lg:col-span-7 bg-[#0D0D0E] border border-white/15 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#4ADE80] font-medium">
                    Novo padrão pronto para postar
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCaption}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#E69F24] text-[#0D0D0E] rounded-md hover:bg-[#f0ad37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedCaption ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Legenda copiada
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copiar Legenda
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-3 text-sm font-semibold text-[#F4F1EA] leading-relaxed">
                  {activeCaption.afterHook}
                </p>
                <p className="mt-3 text-sm text-[#D1CCC0] whitespace-pre-line leading-relaxed">
                  {activeCaption.afterBody}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Separation + Local Collabs + Google Reviews QR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-[#151517] border border-white/10 rounded-xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-[#F4F1EA]">
              Separação visual e alavancas locais em Varginha
            </h3>
            <p className="mt-1 text-sm text-[#A39E93]">
              Em 1 segundo no feed, o seguidor precisa diferenciar a noite de mesa da festa
              de pista.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-[#0D0D0E] border border-white/10 rounded-lg">
                <p className="text-xs font-medium text-[#E69F24]">
                  Quinta &amp; Sexta · Noites da Casa
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#F4F1EA]">
                  Bar, Karaokê, Sinuca &amp; Open Chopp
                </p>
                <p className="mt-1 text-xs text-[#A39E93] leading-relaxed">
                  Entrada acessível, foco em consumo de mesa, porções na chapa e reservas de
                  aniversariantes. Capas com tipografia limpa da casa.
                </p>
              </div>

              <div className="p-4 bg-[#0D0D0E] border border-white/10 rounded-lg">
                <p className="text-xs font-medium text-[#F4F1EA]">
                  Sábado · Festas &amp; Collabs
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#F4F1EA]">
                  Authentic, Madhouse, Folia &amp; Urban Sound
                </p>
                <p className="mt-1 text-xs text-[#A39E93] leading-relaxed">
                  Público de pista, DJs convidados e venda de ingressos antecipados em
                  doquinhas.com/ingressos com estética das produtoras.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 space-y-3 text-sm text-[#D1CCC0]">
              <p>
                <span className="text-[#F4F1EA] font-medium">Collab com a Krug:</span>{' '}
                marcar ou publicar em Collab com a cervejaria nas sextas de Open Chopp para
                atingir a base regional.
              </p>
              <p>
                <span className="text-[#F4F1EA] font-medium">
                  Criadores locais de Varginha:
                </span>{' '}
                convidar 2 a 3 micro-influenciadores por mês (gastronomia, rolês ou humor
                universitário) para mesa + porção + karaokê em Collab.
              </p>
              <p>
                <span className="text-[#F4F1EA] font-medium">
                  Convite de Aniversariante:
                </span>{' '}
                enviar arte &ldquo;Meu aniversário é no Doquinhas!&rdquo; no WhatsApp assim
                que confirmar a mesa para gerar boca a boca nos Stories.
              </p>
            </div>
          </div>

          {/* QR Code de Mesa Preview */}
          <div className="lg:col-span-5 bg-[#151517] border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#E69F24]">
                Motor de Avaliações no Google
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#F4F1EA]">
                Display discreto de mesa
              </h3>
              <p className="mt-2 text-sm text-[#A39E93] leading-relaxed">
                Avaliações recentes e nota alta colocam o Doquinhas no topo das buscas locais
                (&ldquo;bar com karaokê em Varginha&rdquo;, &ldquo;onde ir hoje em
                Varginha&rdquo;).
              </p>
            </div>

            {/* Minimalist B&W Table Tent Preview */}
            <div className="mt-6 bg-[#F4F1EA] text-[#0D0D0E] rounded-xl p-6 text-center">
              <p className="text-xs font-semibold tracking-wide">
                DOQUINHAS BAR · DESDE 1971
              </p>
              <p className="mt-2 font-display text-lg font-bold leading-snug">
                Curtiu o chopp e o karaokê hoje?
              </p>
              <div className="my-4 inline-flex items-center justify-center p-3 bg-white rounded-lg border border-[#0D0D0E]/15">
                <QrCode className="w-20 h-20 text-[#0D0D0E]" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <p className="text-xs text-[#3F3F46] max-w-[240px] mx-auto">
                Aponte a câmera e conte em 15 segundos como foi sua noite no Google.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
