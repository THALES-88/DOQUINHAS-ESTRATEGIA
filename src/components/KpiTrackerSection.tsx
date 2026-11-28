import {FormEvent, useState} from 'react';
import {Plus, RotateCcw, Trash2} from 'lucide-react';
import {KpiEntry} from '../data/strategyData';

interface KpiTrackerSectionProps {
  entries: KpiEntry[];
  onAddEntry: (entry: Omit<KpiEntry, 'id'>) => void;
  onRemoveEntry: (id: string) => void;
  onResetEntries: () => void;
}

const KPI_DEFINITIONS = [
  {
    name: 'Cliques no Link da Bio',
    desc: 'Quantas pessoas visitam o perfil e clicam para reservar mesa ou comprar ingresso.',
  },
  {
    name: 'Reservas de Aniversariantes',
    desc: 'Mesas fechadas via WhatsApp usando o benefício do Open Chopp gratuito.',
  },
  {
    name: 'Compartilhamentos & Salvamentos',
    desc: 'Indicador real de que o conteúdo gerou desejo (meta: superar curtidas).',
  },
  {
    name: 'Alcance de Não-Seguidores (%)',
    desc: 'Mede o quanto os Reels furam a bolha e atraem público novo em Varginha.',
  },
];

export function KpiTrackerSection({
  entries,
  onAddEntry,
  onRemoveEntry,
  onResetEntries,
}: KpiTrackerSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [monthLabel, setMonthLabel] = useState('');
  const [linkClicks, setLinkClicks] = useState('340');
  const [birthdayBookings, setBirthdayBookings] = useState('16');
  const [sharesAndSaves, setSharesAndSaves] = useState('52');
  const [nonFollowerReachPct, setNonFollowerReachPct] = useState('46');
  const [note, setNote] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!monthLabel.trim()) return;
    onAddEntry({
      monthLabel: monthLabel.trim(),
      linkClicks: Math.max(0, Number(linkClicks) || 0),
      birthdayBookings: Math.max(0, Number(birthdayBookings) || 0),
      sharesAndSaves: Math.max(0, Number(sharesAndSaves) || 0),
      nonFollowerReachPct: Math.min(100, Math.max(0, Number(nonFollowerReachPct) || 0)),
      note: note.trim() || 'Registro mensal lançado pela gestão.',
    });
    setMonthLabel('');
    setNote('');
    setShowForm(false);
  };

  return (
    <section id="kpis" className="py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#E69F24]">
              05. KPIs para Acompanhar Mensalmente
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F1EA] text-balance">
              Métricas reais de negócio para João Pedro &amp; Brenda
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#E69F24] text-[#0D0D0E] rounded-lg hover:bg-[#f0ad37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Registrar mês
            </button>
            <button
              type="button"
              onClick={onResetEntries}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#A39E93] hover:text-[#F4F1EA] border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Restaurar referência
            </button>
          </div>
        </div>

        {/* 4 Core KPI Definitions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KPI_DEFINITIONS.map((kpi, idx) => (
            <div
              key={kpi.name}
              className="bg-[#151517] border border-white/10 rounded-xl p-5"
            >
              <p className="text-xs font-mono-tabular text-[#E69F24]">KPI 0{idx + 1}</p>
              <h3 className="mt-1.5 font-display text-base font-semibold text-[#F4F1EA]">
                {kpi.name}
              </h3>
              <p className="mt-1.5 text-xs text-[#A39E93] leading-relaxed">
                {kpi.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Log Monthly Metrics Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-[#151517] border border-[#E69F24]/50 rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end"
          >
            <div className="lg:col-span-2">
              <label
                htmlFor="kpi-month"
                className="block text-xs font-medium text-[#A39E93] mb-1.5"
              >
                Mês de referência
              </label>
              <input
                id="kpi-month"
                type="text"
                required
                placeholder="Ex.: Dezembro 2026"
                value={monthLabel}
                onChange={(e) => setMonthLabel(e.target.value)}
                className="w-full bg-[#0D0D0E] border border-white/15 rounded-lg px-3 py-2 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#E69F24]"
              />
            </div>

            <div>
              <label
                htmlFor="kpi-clicks"
                className="block text-xs font-medium text-[#A39E93] mb-1.5"
              >
                Cliques na Bio
              </label>
              <input
                id="kpi-clicks"
                type="number"
                min={0}
                value={linkClicks}
                onChange={(e) => setLinkClicks(e.target.value)}
                className="w-full bg-[#0D0D0E] border border-white/15 rounded-lg px-3 py-2 text-sm font-mono-tabular text-[#F4F1EA] focus:outline-none focus:border-[#E69F24]"
              />
            </div>

            <div>
              <label
                htmlFor="kpi-birthdays"
                className="block text-xs font-medium text-[#A39E93] mb-1.5"
              >
                Aniversários
              </label>
              <input
                id="kpi-birthdays"
                type="number"
                min={0}
                value={birthdayBookings}
                onChange={(e) => setBirthdayBookings(e.target.value)}
                className="w-full bg-[#0D0D0E] border border-white/15 rounded-lg px-3 py-2 text-sm font-mono-tabular text-[#F4F1EA] focus:outline-none focus:border-[#E69F24]"
              />
            </div>

            <div>
              <label
                htmlFor="kpi-shares"
                className="block text-xs font-medium text-[#A39E93] mb-1.5"
              >
                Envios/Salvos (média)
              </label>
              <input
                id="kpi-shares"
                type="number"
                min={0}
                value={sharesAndSaves}
                onChange={(e) => setSharesAndSaves(e.target.value)}
                className="w-full bg-[#0D0D0E] border border-white/15 rounded-lg px-3 py-2 text-sm font-mono-tabular text-[#F4F1EA] focus:outline-none focus:border-[#E69F24]"
              />
            </div>

            <div>
              <label
                htmlFor="kpi-reach"
                className="block text-xs font-medium text-[#A39E93] mb-1.5"
              >
                Não-seguidores (%)
              </label>
              <input
                id="kpi-reach"
                type="number"
                min={0}
                max={100}
                value={nonFollowerReachPct}
                onChange={(e) => setNonFollowerReachPct(e.target.value)}
                className="w-full bg-[#0D0D0E] border border-white/15 rounded-lg px-3 py-2 text-sm font-mono-tabular text-[#F4F1EA] focus:outline-none focus:border-[#E69F24]"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-5">
              <label
                htmlFor="kpi-note"
                className="block text-xs font-medium text-[#A39E93] mb-1.5"
              >
                Observação do mês
              </label>
              <input
                id="kpi-note"
                type="text"
                placeholder="Ex.: Semana com Collab da Krug + 2 criadores locais"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full bg-[#0D0D0E] border border-white/15 rounded-lg px-3 py-2 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#E69F24]"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full px-4 py-2 text-sm font-semibold bg-[#E69F24] text-[#0D0D0E] rounded-lg hover:bg-[#f0ad37] transition-colors cursor-pointer"
              >
                Salvar mês
              </button>
            </div>
          </form>
        )}

        {/* Tabular KPI Ledger */}
        <div className="bg-[#151517] border border-white/10 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-xs text-[#A39E93]">
                  <th className="py-3.5 px-5 font-medium">Período</th>
                  <th className="py-3.5 px-4 font-medium text-right">
                    Cliques na Bio
                  </th>
                  <th className="py-3.5 px-4 font-medium text-right">
                    Aniversários
                  </th>
                  <th className="py-3.5 px-4 font-medium text-right">
                    Envios/Salvos
                  </th>
                  <th className="py-3.5 px-4 font-medium text-right">
                    Não-Seguidores
                  </th>
                  <th className="py-3.5 px-5 font-medium">Contexto</th>
                  <th className="py-3.5 px-4 font-medium text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {entries.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-8 px-5 text-center text-sm text-[#A39E93]"
                    >
                      Nenhum registro mensal cadastrado. Clique em &ldquo;Registrar mês&rdquo;
                      para lançar os números do Instagram Insights e WhatsApp.
                    </td>
                  </tr>
                ) : (
                  entries.map((entry) => (
                    <tr
                      key={entry.id}
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-3.5 px-5 font-medium text-[#F4F1EA] whitespace-nowrap">
                        {entry.monthLabel}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular text-[#F4F1EA]">
                        {entry.linkClicks}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular text-[#E69F24] font-medium">
                        {entry.birthdayBookings}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular text-[#F4F1EA]">
                        {entry.sharesAndSaves}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular text-[#F4F1EA]">
                        {entry.nonFollowerReachPct}%
                      </td>
                      <td className="py-3.5 px-5 text-xs text-[#A39E93] max-w-xs">
                        {entry.note}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onRemoveEntry(entry.id)}
                          aria-label={`Remover registro ${entry.monthLabel}`}
                          className="inline-flex items-center justify-center w-8 h-8 text-[#A39E93] hover:text-[#F87171] rounded-md transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
