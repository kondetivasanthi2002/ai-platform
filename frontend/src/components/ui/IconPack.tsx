import React from 'react';
import { 
  Cpu, Database, Bot, ShieldCheck, Zap, Layers, DollarSign, BarChart3, 
  Terminal, Server, Activity, AlertCircle, CheckCircle2, Lock, Key, 
  Workflow, FileText, Sparkles, Sliders, RefreshCw, ChevronRight, Settings
} from 'lucide-react';

export const IconRegistry = {
  cpu: Cpu,
  database: Database,
  bot: Bot,
  shield: ShieldCheck,
  zap: Zap,
  layers: Layers,
  dollar: DollarSign,
  chart: BarChart3,
  terminal: Terminal,
  server: Server,
  activity: Activity,
  alert: AlertCircle,
  check: CheckCircle2,
  lock: Lock,
  key: Key,
  workflow: Workflow,
  file: FileText,
  sparkles: Sparkles,
  sliders: Sliders,
  refresh: RefreshCw,
  chevron: ChevronRight,
  settings: Settings
};

export interface IconBadgeProps {
  iconName: keyof typeof IconRegistry;
  label: string;
  variant?: 'primary' | 'success' | 'warning' | 'info';
}

export const IconBadge: React.FC<IconBadgeProps> = ({ iconName, label, variant = 'primary' }) => {
  const IconComponent = IconRegistry[iconName] || Cpu;
  const colorMap = {
    primary: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
    success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    info: 'bg-sky-500/10 text-sky-400 border-sky-500/30'
  };

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold ${colorMap[variant]}`}>
      <IconComponent className="w-4 h-4 animate-pulse" />
      <span>{label}</span>
    </div>
  );
};
