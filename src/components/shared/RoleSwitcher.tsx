import { useState } from 'react';
import { usePortal } from '@/contexts/PortalContext';
import { PortalType } from '@/types/portal';
import { Building2, Hotel, Briefcase, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const portalConfig: { type: PortalType; label: string; icon: React.ReactNode; shortLabel: string }[] = [
  { type: 'tmc', label: '差旅公司端', shortLabel: 'TMC', icon: <Briefcase className="w-4 h-4" /> },
  { type: 'hotel', label: '酒店端', shortLabel: 'Hotel', icon: <Hotel className="w-4 h-4" /> },
  { type: 'enterprise', label: '企业端', shortLabel: 'Enterprise', icon: <Building2 className="w-4 h-4" /> },
];

export function RoleSwitcher() {
  const { currentPortal, setCurrentPortal } = usePortal();
  const [expanded, setExpanded] = useState(false);

  const currentConfig = portalConfig.find((p) => p.type === currentPortal)!;

  return (
    <div className="fixed bottom-6 right-0 z-50 flex items-center">
      {/* Collapsed state: small tab on the right edge */}
      <div
        className={cn(
          'transition-all duration-300 ease-in-out overflow-hidden',
          expanded ? 'max-w-[400px] opacity-100 mr-4' : 'max-w-0 opacity-0'
        )}
      >
        <div className="bg-card border border-border rounded-2xl shadow-lg p-1.5 flex gap-1 whitespace-nowrap">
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
              <span>{portal.shortLabel}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Toggle button */}
      <button
        onClick={() => setExpanded(!expanded)}
        className={cn(
          'flex items-center gap-1.5 py-2.5 pl-3 pr-2 bg-card border border-border border-r-0 rounded-l-xl shadow-lg text-sm font-medium transition-all duration-200 hover:bg-muted',
          expanded ? 'text-foreground' : 'text-muted-foreground'
        )}
      >
        {!expanded && (
          <>
            {currentConfig.icon}
            <span className="text-xs">{currentConfig.shortLabel}</span>
          </>
        )}
        {expanded ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </div>
  );
}
