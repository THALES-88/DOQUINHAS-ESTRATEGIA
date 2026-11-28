import {useEffect, useState} from 'react';
import {ActionPlanSection} from './components/ActionPlanSection';
import {AuditAndBioSection} from './components/AuditAndBioSection';
import {ContentAndGrowthSection} from './components/ContentAndGrowthSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {KpiTrackerSection} from './components/KpiTrackerSection';
import {LinkFunnelSimulator} from './components/LinkFunnelSimulator';
import {TopBar} from './components/TopBar';
import {
  ActionTask,
  INITIAL_ACTION_TASKS,
  INITIAL_KPI_LOG,
  KpiEntry,
} from './data/strategyData';

const TASKS_STORAGE_KEY = 'doquinhas_action_tasks_v1';
const KPI_STORAGE_KEY = 'doquinhas_kpi_entries_v1';

export default function App() {
  const [tasks, setTasks] = useState<ActionTask[]>(() => {
    try {
      const saved = localStorage.getItem(TASKS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial tasks
    }
    return INITIAL_ACTION_TASKS;
  });

  const [kpiEntries, setKpiEntries] = useState<KpiEntry[]>(() => {
    try {
      const saved = localStorage.getItem(KPI_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to initial KPIs
    }
    return INITIAL_KPI_LOG;
  });

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem(KPI_STORAGE_KEY, JSON.stringify(kpiEntries));
    } catch {
      // Ignore storage quota errors
    }
  }, [kpiEntries]);

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? {...task, done: !task.done} : task)),
    );
  };

  const handleAddTask = (week: 1 | 2 | 3 | 4, title: string, detail: string) => {
    const weekFocusMap: Record<1 | 2 | 3 | 4, string> = {
      1: 'Arrumar a Casa (Conversão)',
      2: 'Captação de Acervo Visual',
      3: 'Novos Fixados & Ritmo',
      4: 'Expansão & Prova Social',
    };
    const newTask: ActionTask = {
      id: `custom-${Date.now()}`,
      week,
      weekTitle: `Semana ${week}`,
      focus: weekFocusMap[week],
      title,
      detail,
      done: false,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const handleResetTasks = () => {
    setTasks(INITIAL_ACTION_TASKS);
  };

  const handleAddKpiEntry = (entry: Omit<KpiEntry, 'id'>) => {
    setKpiEntries((prev) => [...prev, {...entry, id: `kpi-${Date.now()}`}]);
  };

  const handleRemoveKpiEntry = (id: string) => {
    setKpiEntries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetKpiEntries = () => {
    setKpiEntries(INITIAL_KPI_LOG);
  };

  const handleJumpToSimulator = () => {
    const el = document.getElementById('link-funnel');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const completedTasksCount = tasks.filter((t) => t.done).length;

  return (
    <div className="min-h-screen bg-[#0D0D0E] text-[#F4F1EA]">
      <TopBar onJumpToSimulator={handleJumpToSimulator} />
      <main>
        <HeroSection
          completedTasksCount={completedTasksCount}
          totalTasksCount={tasks.length}
        />
        <AuditAndBioSection />
        <LinkFunnelSimulator />
        <ContentAndGrowthSection />
        <ActionPlanSection
          tasks={tasks}
          onToggleTask={handleToggleTask}
          onAddTask={handleAddTask}
          onResetTasks={handleResetTasks}
        />
        <KpiTrackerSection
          entries={kpiEntries}
          onAddEntry={handleAddKpiEntry}
          onRemoveEntry={handleRemoveKpiEntry}
          onResetEntries={handleResetKpiEntries}
        />
      </main>
      <Footer />
    </div>
  );
}
