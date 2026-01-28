import { KPICard } from '@/components/shared/KPICard';
import { TodoCard } from '@/components/shared/TodoCard';
import { ProjectBatchCard } from '@/components/shared/ProjectBatchCard';
import { MapPlaceholder } from '@/components/shared/MapPlaceholder';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

const kpis = [
  { label: '在推进项目/批次', value: '24 / 67', icon: 'projects', change: 12, variant: 'default' as const },
  { label: '今日超期待办', value: '8', icon: 'overdue', variant: 'danger' as const },
  { label: '今日异常数', value: '5', icon: 'errors', variant: 'warning' as const },
  { label: '覆盖缺口', value: '23%', icon: 'coverage', change: -3, variant: 'default' as const },
];

const todos = [
  { type: 'data' as const, title: '资料补齐', count: 15, urgentCount: 3 },
  { type: 'quote' as const, title: '待报价', count: 28, urgentCount: 5, deadline: '今天 18:00' },
  { type: 'negotiate' as const, title: '待议价', count: 12, urgentCount: 2 },
  { type: 'sign' as const, title: '待签署', count: 8 },
  { type: 'compliance' as const, title: '待上线/验收', count: 6 },
  { type: 'complaint' as const, title: '投诉工单', count: 3, urgentCount: 1 },
];

const projects = [
  { name: '华为2026新签项目', type: 'new' as const, currentStep: 3, totalSteps: 5, status: 'on-track' as const, owner: '张经理', dueDate: '2026-03-15' },
  { name: '字节跳动2026新签', type: 'new' as const, currentStep: 2, totalSteps: 5, status: 'at-risk' as const, blockedReason: '5家酒店报价超期', owner: '赵经理', dueDate: '2026-04-01' },
  { name: '腾讯2026续签项目', type: 'renewal' as const, currentStep: 2, totalSteps: 5, status: 'at-risk' as const, blockedReason: '3家酒店未响应', owner: '李经理', dueDate: '2026-02-28' },
  { name: '美团2026续签项目', type: 'renewal' as const, currentStep: 4, totalSteps: 5, status: 'on-track' as const, owner: '孙经理', dueDate: '2026-03-20' },
  { name: '阿里托管项目', type: 'managed' as const, currentStep: 4, totalSteps: 5, status: 'delayed' as const, blockedReason: '合同条款待确认', owner: '王经理', dueDate: '2026-02-15' },
  { name: '京东托管项目', type: 'managed' as const, currentStep: 3, totalSteps: 5, status: 'on-track' as const, owner: '周经理', dueDate: '2026-03-10' },
];

export function TMCDashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Row */}
      <div className="grid grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {/* Main content: Projects + Todos */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left: Project & Batch Progress */}
        <div className="col-span-8">
          <div className="section-card h-full">
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title">项目&批次推进看板</h2>
            </div>
            <Tabs defaultValue="new" className="w-full">
              <TabsList className="mb-4">
                <TabsTrigger value="new">新签</TabsTrigger>
                <TabsTrigger value="renewal">续签</TabsTrigger>
                <TabsTrigger value="managed">托管</TabsTrigger>
              </TabsList>
              <TabsContent value="new" className="space-y-3">
                {projects.filter(p => p.type === 'new').map((project, index) => (
                  <ProjectBatchCard key={index} {...project} />
                ))}
              </TabsContent>
              <TabsContent value="renewal" className="space-y-3">
                {projects.filter(p => p.type === 'renewal').map((project, index) => (
                  <ProjectBatchCard key={index} {...project} />
                ))}
              </TabsContent>
              <TabsContent value="managed" className="space-y-3">
                {projects.filter(p => p.type === 'managed').map((project, index) => (
                  <ProjectBatchCard key={index} {...project} />
                ))}
              </TabsContent>
            </Tabs>
            <div className="flex justify-center pt-4 border-t border-border/50 mt-4">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                查看更多
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>

        {/* Right: Todo Cards */}
        <div className="col-span-4">
          <div className="section-card h-full">
            <h2 className="section-title mb-4">待办任务</h2>
            <div className="grid grid-cols-2 gap-3">
              {todos.map((todo, index) => (
                <TodoCard key={index} {...todo} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom: Map + Risk */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left: Coverage Map */}
        <div className="col-span-8">
          <MapPlaceholder
            title="POI覆盖&热力地图"
            actions={[
              { label: '生成拓店清单', onClick: () => {} },
              { label: '生成邀约名单', onClick: () => {} },
            ]}
          />
        </div>

        {/* Right: Risk List */}
        <div className="col-span-4">
          <div className="section-card h-full">
            <h3 className="section-title mb-4">Top风险项目</h3>
            <div className="space-y-3">
              {[
                { name: '字节跳动新签', risk: '5家酒店报价超期', level: 'high' },
                { name: '美团续签', risk: '价格涨幅超标', level: 'medium' },
                { name: '京东托管', risk: 'Mapping待确认', level: 'low' },
              ].map((item, index) => (
                <div key={index} className="p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm">{item.name}</span>
                    <span className={`w-2 h-2 rounded-full ${
                      item.level === 'high' ? 'bg-destructive' : 
                      item.level === 'medium' ? 'bg-warning' : 'bg-muted-foreground'
                    }`} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{item.risk}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
