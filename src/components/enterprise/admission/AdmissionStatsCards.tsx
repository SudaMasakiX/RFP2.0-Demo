import { Card, CardContent } from '@/components/ui/card';
import { AdmissionStats } from '@/types/admission';
import { 
  Building2, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Clock, 
  Users 
} from 'lucide-react';

interface AdmissionStatsCardsProps {
  stats: AdmissionStats;
  onFilterChange: (filter: string | null) => void;
  activeFilter: string | null;
}

export function AdmissionStatsCards({ stats, onFilterChange, activeFilter }: AdmissionStatsCardsProps) {
  const cards = [
    { 
      key: null, 
      label: '全部酒店', 
      value: stats.total, 
      icon: Building2,
      bgColor: 'bg-primary/10',
      iconColor: 'text-primary'
    },
    { 
      key: 'passed', 
      label: '通过', 
      value: stats.passed, 
      icon: CheckCircle2,
      bgColor: 'bg-emerald-100',
      iconColor: 'text-emerald-600'
    },
    { 
      key: 'risk', 
      label: '风险', 
      value: stats.risk, 
      icon: AlertTriangle,
      bgColor: 'bg-amber-100',
      iconColor: 'text-amber-600'
    },
    { 
      key: 'blocked', 
      label: '拦截', 
      value: stats.blocked, 
      icon: XCircle,
      bgColor: 'bg-red-100',
      iconColor: 'text-red-600'
    },
    { 
      key: 'pending', 
      label: '待补齐', 
      value: stats.pending, 
      icon: Clock,
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    { 
      key: 'candidate', 
      label: '已入候选', 
      value: stats.candidate, 
      icon: Users,
      bgColor: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
  ];

  return (
    <div className="grid grid-cols-6 gap-4">
      {cards.map((card) => (
        <Card 
          key={card.key ?? 'all'}
          className={`cursor-pointer transition-all hover:shadow-md ${
            activeFilter === card.key ? 'ring-2 ring-primary' : ''
          }`}
          onClick={() => onFilterChange(card.key)}
        >
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg ${card.bgColor} flex items-center justify-center`}>
                <card.icon className={`w-5 h-5 ${card.iconColor}`} />
              </div>
              <div>
                <p className="text-2xl font-bold">{card.value}</p>
                <p className="text-xs text-muted-foreground">{card.label}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
