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
        'relative flex items-center gap-2 px-4 py-3 rounded-lg border-2 transition-all duration-300',
        'hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary/20',
        selected
          ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400'
          : 'border-muted bg-background text-muted-foreground hover:border-muted-foreground/30',
        highlighted && 'animate-pulse ring-2 ring-primary/50'
      )}
    >
      <Icon className="w-4 h-4" />
      <span className="text-sm font-medium">{label}</span>
      {selected && (
        <Check className="w-4 h-4 ml-auto text-emerald-600 dark:text-emerald-400" />
      )}
    </button>
  );
}
