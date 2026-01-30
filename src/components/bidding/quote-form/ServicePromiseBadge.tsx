import { cn } from '@/lib/utils';
import { CreditCard, Building, ShieldCheck, FileText, Check } from 'lucide-react';

const iconMap = {
  CreditCard,
  Building,
  ShieldCheck,
  FileText,
};

interface ServicePromiseBadgeProps {
  id: string;
  label: string;
  icon: keyof typeof iconMap;
  selected: boolean;
  onToggle: () => void;
  highlighted?: boolean;
}

export function ServicePromiseBadge({
  label,
  icon,
  selected,
  onToggle,
  highlighted,
}: ServicePromiseBadgeProps) {
  const Icon = iconMap[icon];

  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        'relative flex items-center gap-1.5 px-3 py-1.5 rounded-md border transition-all',
        'hover:shadow-sm focus:outline-none focus:ring-1 focus:ring-primary/20',
        selected
          ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400'
          : 'border-border bg-background text-muted-foreground hover:border-muted-foreground/30',
        highlighted && 'animate-pulse ring-2 ring-primary/50'
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      <span className="text-sm">{label}</span>
      {selected && (
        <Check className="w-3.5 h-3.5 ml-1 text-emerald-600 dark:text-emerald-400" />
      )}
    </button>
  );
}
