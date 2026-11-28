import {FormEvent, useState} from 'react';
import {CheckSquare, Plus, RotateCcw, Square} from 'lucide-react';
import {ActionTask} from '../data/strategyData';

interface ActionPlanSectionProps {
  tasks: ActionTask[];
  onToggleTask: (id: string) => void;
  onAddTask: (week: 1 | 2 | 3 | 4, title: string, detail: string) => void;
  onResetTasks: () => void;
}

export function ActionPlanSection({
  tasks,
  onToggleTask,
  onAddTask,
  onResetTasks,
}: ActionPlanSectionProps) {
  const [weekFilter, setWeekFilter] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [newTitle, setNewTitle] = useState('');
  const [newDetail, setNewDetail] = useState('');
  const [newWeek, setNewWeek] = useState<1 | 2 | 3 | 4>(1);
  const [showAddForm, setShowAddForm] = useState(false);

  const completedCount = tasks.filter((t) => t.done).length;
  const completionPct =
    tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const filteredTasks =
    weekFilter === 'all' ? tasks : tasks.filter((t) => t.week === weekFilter);

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTask(
      newWeek,
      newTitle.trim(),
      newDetail.trim() || 'Entrega adicional cadastrada pela gestão.',
    );
    setNewTitle('');
    setNewDetail('');
    setShowAddForm(false);
  };

  return (
    <section id="plano-30-dias" className="py-16 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-[#E69F24]">
              04. Plano de Ação — Primeiros 30 Dias
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F1EA] text-balance">
              Cronograma prático de execução semanal
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#E69F24] text-[#0D0D0E] rounded-lg hover:bg-[#f0ad37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Adicionar entrega
            </button>
            <button
              type="button"
              onClick={onResetTasks}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#A39E93] hover:text-[#F4F1EA] border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reiniciar lista
            </button>
          </div>
        </div>

        {/* Progress Bar & Week Filter */}
        <div className="bg-[#151517] border border-white/10 rounded-xl p-5 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#A39E93]">Progresso salvo no navegador</p>
              <p className="mt-1 font-mono-tabular text-lg font-medium text-[#F4F1EA]">
                {completedCount} de {tasks.length} entregas concluídas ({completionPct}%)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#0D0D0E] border border-white/10 rounded-lg">
              {[
                {id: 'all', label: 'Todas'},
                {id: 1, label: 'Semana 1'},
                {id: 2, label: 'Semana 2'},
                {id: 3, label: 'Semana 3'},
                {id: 4, label: 'Semana 4'},
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setWeekFilter(tab.id as 'all' | 1 | 2 | 3 | 4)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    weekFilter === tab.id
                      ? 'bg-[#F4F1EA] text-[#0D0D0E]'
                      : 'text-[#A39E93] hover:text-[#F4F1EA]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 h-2 w-full bg-[#0D0D0E] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#E69F24] transition-all duration-300"
              style={{width: `${completionPct}%`}}
            />
          </div>
        </div>

        {/* Add Custom Deliverable Form */}
        {showAddForm && (
          <form
            onSubmit={handleCreate}
            className="bg-[#151517] border border-[#E69F24]/50 rounded-xl p-5 mb-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
          >
            <div className="md:col-span-2">
              <label
                htmlFor="task-week"
                className="block text-xs font-medium text-[#A39E93] mb-1.5"
              >
                Semana
              </label>
              <select
                id="task-week"
                value={newWeek}
                onChange={(e) => setNewWeek(Number(e.target.value) as 1 | 2 | 3 | 4)}
                className="w-full bg-[#0D0D0E] border border-white/15 rounded-lg px-3 py-2 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#E69F24]"
              >
                <option value={1}>Semana 1</option>
                <option value={2}>Semana 2</option>
                <option value={3}>Semana 3</option>
                <option value={4}>Semana 4</option>
              </select>
            </div>
            <div className="md:col-span-4">
              <label
                htmlFor="task-title"
                className="block text-xs font-medium text-[#A39E93] mb-1.5"
              >
                Entrega prática
              </label>
              <input
                id="task-title"
                type="text"
                required
                placeholder="Ex.: Definir arte padrão de Terça da Agenda"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full bg-[#0D0D0E] border border-white/15 rounded-lg px-3 py-2 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#E69F24]"
              />
            </div>
            <div className="md:col-span-4">
              <label
                htmlFor="task-detail"
                className="block text-xs font-medium text-[#A39E93] mb-1.5"
              >
                Observação (opcional)
              </label>
              <input
                id="task-detail"
                type="text"
                placeholder="Responsável ou detalhe operacional"
                value={newDetail}
                onChange={(e) => setNewDetail(e.target.value)}
                className="w-full bg-[#0D0D0E] border border-white/15 rounded-lg px-3 py-2 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#E69F24]"
              />
            </div>
            <div className="md:col-span-2 flex gap-2">
              <button
                type="submit"
                className="w-full px-4 py-2 text-sm font-semibold bg-[#E69F24] text-[#0D0D0E] rounded-lg hover:bg-[#f0ad37] transition-colors cursor-pointer"
              >
                Salvar
              </button>
            </div>
          </form>
        )}

        {/* Interactive Checklist Table/Rows */}
        <div className="bg-[#151517] border border-white/10 rounded-xl divide-y divide-white/10">
          {filteredTasks.map((task) => (
            <button
              key={task.id}
              type="button"
              onClick={() => onToggleTask(task.id)}
              className="w-full text-left px-5 py-4 flex items-start gap-4 hover:bg-white/[0.02] transition-colors cursor-pointer"
            >
              <span className="mt-0.5 text-[#E69F24] shrink-0">
                {task.done ? (
                  <CheckSquare className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Square className="w-5 h-5 text-[#A39E93]" aria-hidden="true" />
                )}
              </span>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[#A39E93]">
                  <span className="font-mono-tabular text-[#E69F24]">
                    {task.weekTitle}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{task.focus}</span>
                  <span aria-hidden="true">·</span>
                  <span className={task.done ? 'text-[#4ADE80]' : 'text-[#A39E93]'}>
                    {task.done ? 'Concluído' : 'Pendente'}
                  </span>
                </div>

                <p
                  className={`mt-1 text-sm sm:text-base font-medium ${
                    task.done ? 'line-through text-[#A39E93]' : 'text-[#F4F1EA]'
                  }`}
                >
                  {task.title}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#A39E93] leading-relaxed">
                  {task.detail}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
