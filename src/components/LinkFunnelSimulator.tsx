import {useMemo, useState} from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Gift,
  MapPin,
  MessageCircle,
  Star,
  Ticket,
  UtensilsCrossed,
} from 'lucide-react';
import {LINK_AUDIT} from '../data/strategyData';

export function LinkFunnelSimulator() {
  const [viewMode, setViewMode] = useState<'after' | 'before'>('after');
  const [activeButtonId, setActiveButtonId] = useState<string>('aniversario');
  const [guestCount, setGuestCount] = useState('10');
  const [nightDay, setNightDay] = useState('Sexta-feira');
  const [copiedWa, setCopiedWa] = useState(false);

  const selectedPreview =
    LINK_AUDIT.recommendedButtons.find((b) => b.id === activeButtonId) ||
    LINK_AUDIT.recommendedButtons[0];

  const waMessage = useMemo(() => {
    return `Olá equipe do Doquinhas! Quero reservar uma mesa para comemorar meu aniversário na ${nightDay} para cerca de ${guestCount || '10'} pessoas e garantir o benefício do Open Chopp gratuito.`;
  }, [guestCount, nightDay]);

  const waUrl = useMemo(() => {
    return `https://wa.me/5535999999999?text=${encodeURIComponent(waMessage)}`;
  }, [waMessage]);

  const handleCopyWa = async () => {
    try {
      await navigator.clipboard.writeText(waMessage);
      setCopiedWa(true);
      setTimeout(() => setCopiedWa(false), 2000);
    } catch {
      setCopiedWa(false);
    }
  };

  const getButtonIcon = (id: string) => {
    switch (id) {
      case 'aniversario':
        return <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'ingressos':
        return <Ticket className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'cardapio':
        return <UtensilsCrossed className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'mapa':
        return <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />;
      default:
        return <Star className="w-4 h-4 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <section id="link-funnel" className="py-16 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium text-[#E69F24]">
              02. Arquitetura de Conversão (Link da Bio)
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F1EA] text-balance">
              Unificação em doquinhas.com/links para converter cliques em mesas
            </h2>
          </div>

          {/* Segmented Mode Control */}
          <div className="inline-flex items-center p-1 bg-[#151517] border border-white/10 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setViewMode('before')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'before'
                  ? 'bg-[#F4F1EA] text-[#0D0D0E]'
                  : 'text-[#A39E93] hover:text-[#F4F1EA]'
              }`}
            >
              Atual (Canva)
            </button>
            <button
              type="button"
              onClick={() => setViewMode('after')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'after'
                  ? 'bg-[#E69F24] text-[#0D0D0E] font-semibold'
                  : 'text-[#A39E93] hover:text-[#F4F1EA]'
              }`}
            >
              Novo (doquinhas.com/links)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 3 Conversion Leaks + WhatsApp Builder */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#151517] border border-white/10 rounded-xl p-6">
              <h3 className="font-display text-lg font-semibold text-[#F4F1EA]">
                Os 3 pontos de perda entre o clique e a reserva
              </h3>
              <div className="mt-5 divide-y divide-white/10">
                {LINK_AUDIT.leaks.map((leak, idx) => (
                  <div key={leak.title} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-sm font-medium text-[#F4F1EA]">
                      0{idx + 1}. {leak.title}
                    </p>
                    <p className="mt-1.5 text-xs text-[#F87171]">
                      Antes: <span className="text-[#A39E93]">{leak.current}</span>
                    </p>
                    <p className="mt-1 text-xs text-[#4ADE80]">
                      Correção: <span className="text-[#D1CCC0]">{leak.fix}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp Pre-filled Message Builder */}
            <div className="bg-[#151517] border border-white/10 rounded-xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#F4F1EA]">
                    Configurador de Mensagem Padrão — Reservas no WhatsApp
                  </h3>
                  <p className="text-xs text-[#A39E93] mt-0.5">
                    Teste a mensagem pré-preenchida que o botão 01 dispara para o atendimento.
                  </p>
                </div>
                <MessageCircle className="w-5 h-5 text-[#E69F24]" aria-hidden="true" />
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="wa-day"
                    className="block text-xs font-medium text-[#A39E93] mb-1.5"
                  >
                    Noite preferida
                  </label>
                  <select
                    id="wa-day"
                    value={nightDay}
                    onChange={(e) => setNightDay(e.target.value)}
                    className="w-full bg-[#0D0D0E] border border-white/15 rounded-lg px-3 py-2 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#E69F24]"
                  >
                    <option value="Quinta-feira">Quinta-feira (Karaokê &amp; Sinuca)</option>
                    <option value="Sexta-feira">Sexta-feira (Open Chopp + Karaokê)</option>
                    <option value="Sábado">Sábado (Festa / Evento)</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="wa-guests"
                    className="block text-xs font-medium text-[#A39E93] mb-1.5"
                  >
                    Estimativa de convidados
                  </label>
                  <input
                    id="wa-guests"
                    type="number"
                    min={2}
                    max={80}
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full bg-[#0D0D0E] border border-white/15 rounded-lg px-3 py-2 text-sm font-mono-tabular text-[#F4F1EA] focus:outline-none focus:border-[#E69F24]"
                  />
                </div>
              </div>

              <div className="mt-4 p-3.5 bg-[#0D0D0E] border border-white/10 rounded-lg text-sm text-[#D1CCC0] leading-relaxed">
                &ldquo;{waMessage}&rdquo;
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#A39E93] truncate max-w-[340px]">
                  Link gerado: {waUrl.slice(0, 48)}...
                </span>
                <button
                  type="button"
                  onClick={handleCopyWa}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#F4F1EA] text-[#0D0D0E] rounded-lg hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedWa ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Mensagem copiada
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copiar mensagem padrão
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Mobile Phone Preview */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[380px] bg-[#151517] border border-white/15 rounded-2xl overflow-hidden">
              {/* Simulated Mobile Browser Bar */}
              <div className="bg-[#0D0D0E] border-b border-white/10 px-4 py-3">
                <div className="flex items-center justify-between text-xs text-[#A39E93] mb-1.5">
                  <span className="font-mono-tabular truncate">
                    {viewMode === 'before'
                      ? 'doquinhasbar.canva.link'
                      : 'doquinhas.com/links'}
                  </span>
                  <span
                    className={
                      viewMode === 'before' ? 'text-[#F87171]' : 'text-[#4ADE80]'
                    }
                  >
                    {viewMode === 'before' ? 'Ruído de SEO' : 'Domínio próprio'}
                  </span>
                </div>
                <div className="px-2.5 py-1.5 bg-[#151517] border border-white/10 rounded text-xs truncate">
                  <span className="text-[#A39E93] mr-1">Título da aba:</span>
                  <span
                    className={
                      viewMode === 'before' ? 'text-[#F87171]' : 'text-[#F4F1EA] font-medium'
                    }
                  >
                    {viewMode === 'before'
                      ? 'Tech & Gaming Mobile Website in Fuchsia Orange Cream Bright Gradients Style'
                      : 'Doquinhas Bar · Karaokê, Sinuca & Eventos em Varginha'}
                  </span>
                </div>
              </div>

              {/* Simulated Page Content */}
              <div className="p-5">
                <div className="text-center pb-5 border-b border-white/10">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#0D0D0E] border border-[#E69F24] flex items-center justify-center font-display font-bold text-base text-[#F4F1EA]">
                    DB
                  </div>
                  <h4 className="mt-3 font-display text-lg font-bold text-[#F4F1EA]">
                    DOQUINHAS BAR
                  </h4>
                  <p className="text-xs text-[#A39E93] mt-1">
                    Av. do Contorno, 2720 · Varginha/MG · Desde 1971
                  </p>
                </div>

                {viewMode === 'before' ? (
                  <div className="mt-5 space-y-2.5">
                    {[
                      'Nosso site',
                      'Ingressos',
                      'WhatsApp',
                      'Nos avalie no Google (competindo no topo)',
                    ].map((oldBtn, i) => (
                      <div
                        key={oldBtn}
                        className="w-full px-4 py-3 rounded-lg bg-[#0D0D0E] border border-white/10 text-xs text-[#A39E93] flex items-center justify-between"
                      >
                        <span>{oldBtn}</span>
                        <span className="font-mono-tabular text-[#F87171]">0{i + 1}</span>
                      </div>
                    ))}
                    <p className="pt-2 text-xs text-[#F87171] leading-relaxed">
                      Ausência de Cardápio Digital e de chamada direta para o Open Chopp de
                      aniversariantes.
                    </p>
                  </div>
                ) : (
                  <div className="mt-5 space-y-2.5">
                    {LINK_AUDIT.recommendedButtons.map((btn, idx) => {
                      const isPrimary = idx === 0;
                      const isSelected = btn.id === activeButtonId;
                      return (
                        <button
                          key={btn.id}
                          type="button"
                          onClick={() => setActiveButtonId(btn.id)}
                          className={`w-full text-left px-3.5 py-3 rounded-lg border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                            isPrimary
                              ? 'bg-[#E69F24] text-[#0D0D0E] border-[#E69F24] font-semibold'
                              : isSelected
                              ? 'bg-[#0D0D0E] text-[#F4F1EA] border-[#E69F24]'
                              : 'bg-[#0D0D0E] text-[#F4F1EA] border-white/10 hover:border-white/25'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 text-xs leading-snug">
                            {getButtonIcon(btn.id)}
                            <span>{btn.label}</span>
                          </span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" aria-hidden="true" />
                        </button>
                      );
                    })}

                    {/* Clickable Destination Inspector */}
                    <div className="mt-4 p-3.5 bg-[#0D0D0E] border border-white/15 rounded-lg">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#E69F24] font-medium">
                          {selectedPreview.role}
                        </span>
                        <span className="font-mono-tabular text-[#A39E93]">
                          Botão {selectedPreview.order}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-[#F4F1EA]">
                        {selectedPreview.previewTitle}
                      </p>
                      <p className="mt-1 text-xs text-[#A39E93] leading-relaxed">
                        {selectedPreview.previewDetail}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
