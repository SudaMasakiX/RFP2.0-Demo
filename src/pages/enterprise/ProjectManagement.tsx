import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  Plus, 
  Building2,
  ArrowRight,
  Calendar,
  Users,
  FolderKanban,
  Layers,
  CheckCircle2,
  Clock,
  Hotel,
  TrendingUp,
  FileText
} from 'lucide-react';
import { cn } from '@/lib/utils';

const summaryCards = [
  { label: '项目总数', value: '2', icon: FolderKanban, sub: '本年度', color: 'text-primary', bg: 'bg-primary/10' },
  { label: '批次总数', value: '4', icon: Layers, sub: '跨项目合计', color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: '涉及酒店', value: '498', icon: Hotel, sub: '去重后', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: '整体完成率', value: '67%', icon: TrendingUp, sub: '加权平均', color: 'text-violet-600', bg: 'bg-violet-50' },
];

const projects = [
  { 
    id: '1', 
    name: '中国移动2025年RFP项目', 
    year: 2025, 
    status: 'completed' as const,
    statusLabel: '已完成' as const,
    template: '专业版模板',
    hotels: 312,
    progress: 100,
    owner: '张三',
    createDate: '2024-09-15',
    deadline: '2025-06-30',
    description: '2025年度全国范围酒店协议集中采购项目',
    batches: {
      total: 3,
      completed: 3,
      inProgress: 0,
    },
    redlines: ['必须含早', 'LRA', '免担保'],
    weights: { price: 40, service: 30, facility: 30 },
  },
  { 
    id: '2', 
    name: '中国移动2026年RFP项目', 
    year: 2026, 
    status: 'in-progress' as const,
    statusLabel: '进行中' as const,
    template: '快速版模板',
    hotels: 186,
    progress: 35,
    owner: '张三',
    createDate: '2025-10-20',
    deadline: '2026-03-31',
    description: '2026年度全国范围酒店协议集中采购项目，覆盖华东、华南、华北三大区域',
    batches: {
      total: 1,
      completed: 0,
      inProgress: 1,
    },
    redlines: ['必须含早', 'LRA'],
    weights: { price: 40, service: 30, facility: 30 },
  },
];

export default function ProjectManagement() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'in-progress' | 'completed' | 'cancelled'>('all');

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.status === filter);

  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">项目管理</h1>
              <p className="text-muted-foreground">创建和管理协议签约项目</p>
            </div>
            <div className="flex items-center gap-3">
              <Button onClick={() => navigate('/enterprise/projects/create')}>
                <Plus className="w-4 h-4 mr-2" />
                新建项目
              </Button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-4 gap-4">
            {summaryCards.map(card => {
              const Icon = card.icon;
              return (
                <Card key={card.label}>
                  <CardContent className="pt-5 pb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{card.label}</p>
                        <p className={cn("text-2xl font-bold mt-1", card.color)}>{card.value}</p>
                        <p className="text-xs text-muted-foreground/60 mt-0.5">{card.sub}</p>
                      </div>
                      <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", card.bg)}>
                        <Icon className={cn("w-5 h-5", card.color)} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2">
            {([
              { key: 'all', label: '全部' },
              { key: 'in-progress', label: '进行中' },
              { key: 'completed', label: '已完成' },
              { key: 'cancelled', label: '已作废' },
            ] as const).map(tab => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={cn(
                  'px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors',
                  filter === tab.key
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-muted'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Project List */}
          <div className="space-y-4">
            {filteredProjects.map((project) => (
              <Card 
                key={project.id} 
                className="hover:border-primary/30 transition-colors"
              >
                <CardContent className="py-5 space-y-4">
                  {/* Row 1: Title + Status */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-base">{project.name}</span>
                      {project.status === 'completed' ? (
                        <Badge variant="secondary" className="text-xs font-normal gap-1 bg-emerald-50 text-emerald-700 border-emerald-200">
                          <CheckCircle2 className="w-3 h-3" />
                          已完成
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs font-normal gap-1 bg-primary/5 text-primary border-primary/20">
                          <Clock className="w-3 h-3" />
                          进行中
                        </Badge>
                      )}
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="gap-1"
                      onClick={() => navigate(`/enterprise/projects/${project.id}`)}
                    >
                      进入项目 <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Row 2: Description */}
                  {project.description && (
                    <p className="text-sm text-muted-foreground">{project.description}</p>
                  )}

                  {/* Row 3: Meta Info Grid */}
                  <div className="grid grid-cols-5 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground/70 text-xs">负责人</span>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Users className="w-3.5 h-3.5 text-muted-foreground" />
                        <span>{project.owner}</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground/70 text-xs">涉及酒店</span>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Building2 className="w-3.5 h-3.5 text-muted-foreground" />
                        <span>{project.hotels} 家</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground/70 text-xs">报价模板</span>
                      <div className="flex items-center gap-1.5 mt-1">
                        <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                        <span>{project.template}</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground/70 text-xs">创建日期</span>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                        <span>{project.createDate}</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground/70 text-xs">截止日期</span>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                        <span>{project.deadline}</span>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Row 4: Batch + Progress + Redlines */}
                  <div className="flex items-center gap-6">
                    {/* Batch Stats */}
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-muted-foreground" />
                        <span className="text-muted-foreground">批次</span>
                        <span className="font-semibold">{project.batches.total}</span>
                      </div>
                      <div className="h-3 w-px bg-border" />
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        <span className="text-muted-foreground">进行中</span>
                        <span className="font-medium">{project.batches.inProgress}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span className="text-muted-foreground">已完成</span>
                        <span className="font-medium">{project.batches.completed}</span>
                      </div>
                    </div>

                    <div className="h-3 w-px bg-border" />

                    {/* Redlines */}
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-muted-foreground/70">红线:</span>
                      {project.redlines.map(r => (
                        <span key={r} className="text-xs text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded">{r}</span>
                      ))}
                    </div>

                    <div className="h-3 w-px bg-border" />

                    {/* Weights */}
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground/70">
                      权重: 价格{project.weights.price} / 服务{project.weights.service} / 设施{project.weights.facility}
                    </div>

                    {/* Progress */}
                    <div className="flex items-center gap-2 ml-auto">
                      <Progress value={project.progress} className="w-24 h-1.5" />
                      <span className="text-xs text-muted-foreground font-medium w-8">{project.progress}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
