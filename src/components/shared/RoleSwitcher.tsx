import { usePortal } from '@/contexts/PortalContext';
import { PortalType } from '@/types/portal';
import { Building2, Hotel, Briefcase } from 'lucide-react';
import { cn } from '@/lib/utils';

const portalConfig: { type: PortalType; label: string; icon: React.ReactNode; shortLabel: string }[] = [
  { type: 'tmc', label: '差旅公司端', shortLabel: 'TMC', icon: <Briefcase className="w-4 h-4" /> },
  { type: 'hotel', label: '酒店端', shortLabel: 'Hotel', icon: <Hotel className="w-4 h-4" /> },
  { type: 'enterprise', label: '企业端', shortLabel: 'Enterprise', icon: <Building2 className="w-4 h-4" /> },
];

export function RoleSwitcher() {
  const { currentPortal, setCurrentPortal } = usePortal();

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-card border border-border rounded-2xl shadow-lg p-1.5 flex gap-1">
        {portalConfig.map((portal) => (
          <button
            key={portal.type}
            onClick={() => setCurrentPortal(portal.type)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
              currentPortal === portal.type
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            )}
          >
            {portal.icon}
            <span className="hidden sm:inline">{portal.shortLabel}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
