import { ServiceScoreCard } from '@/components/shared/ServiceScoreCard';
import { TodoCard } from '@/components/shared/TodoCard';
import { OpportunityCard } from '@/components/shared/OpportunityCard';
import { MapPlaceholder } from '@/components/shared/MapPlaceholder';
import { Button } from '@/components/ui/button';
import { ChevronRight, Flame, Filter } from 'lucide-react';

const todos = [
  { type: 'quote' as const, title: '待报价', count: 8, urgentCount: 2, deadline: '今天 18:00' },
  { type: 'negotiate' as const, title: '待议价', count: 5, urgentCount: 1 },
  { type: 'sign' as const, title: '待签署', count: 3 },
  { type: 'compliance' as const, title: '履约风险', count: 2, urgentCount: 2 },
];

const opportunities = [
  { enterpriseName: '华为技术有限公司', distance: '1.2km', heatScore: 95, potentialNights: 1200, status: 'pending-quote' as const, deadline: '2026-02-05' },
  { enterpriseName: '腾讯科技', distance: '2.3km', heatScore: 88, potentialNights: 800, status: 'negotiating' as const, deadline: '2026-02-08' },
  { enterpriseName: '阿里巴巴集团', distance: '3.1km', heatScore: 82, potentialNights: 650, status: 'quoted' as const, deadline: '2026-02-10' },
];

const hotProjects = [
  { name: '华为2026新签', heat: 98, deadline: '3天后', status: '待报价' },
  { name: '腾讯续签项目', heat: 92, deadline: '5天后', status: '议价中' },
  { name: '字节跳动拓店', heat: 85, deadline: '7天后', status: '待报价' },
];

export function HotelDashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Row 1: Score + Todos */}
      <div className="grid grid-cols-12 gap-6">
        {/* Service Score */}
        <div className="col-span-8">
          <ServiceScoreCard
            score={87}
            trend="up"
            trendValue={3}
            riskCount={2}
          />
        </div>

        {/* Todo Overview */}
        <div className="col-span-4">
          <div className="bg-card rounded-xl border border-border p-4 h-full">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm">我的待办</h3>
              <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                {todos.reduce((acc, t) => acc + t.count, 0)}
              </span>
            </div>
            <div className="space-y-2">
              {todos.map((todo, index) => (
                <TodoCard key={index} {...todo} compact />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Map + Hot Projects */}
      <div className="grid grid-cols-12 gap-6">
        {/* Map Mode */}
        <div className="col-span-8">
          <MapPlaceholder
            title="商机地图"
            legendItems={[
              { color: 'bg-primary', label: '企业POI' },
              { color: 'bg-warning', label: '预订热点' },
              { color: 'bg-success', label: '可报名项目' },
            ]}
            actions={[
              { label: '框选生成商机清单', onClick: () => {} },
              { label: '查看热点Top10', onClick: () => {} },
            ]}
          />
        </div>

        {/* Hot Projects */}
        <div className="col-span-4">
          <div className="bg-card rounded-xl border border-border p-4 h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <Flame className="w-4 h-4 text-warning" />
                热门项目/RFP
              </h3>
            </div>
            <div className="space-y-3">
              {hotProjects.map((project, index) => (
                <div key={index} className="p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer group">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm">{project.name}</span>
                    <span className="text-xs text-warning font-medium">热度 {project.heat}</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-muted-foreground">截止 {project.deadline}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-muted">{project.status}</span>
                  </div>
                  <Button 
                    size="sm" 
                    className="w-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    立即报价
                    <ChevronRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Opportunity List */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="section-title">3公里内商机推荐</h2>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              筛选
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {opportunities.map((opp, index) => (
            <OpportunityCard key={index} {...opp} />
          ))}
        </div>
      </div>
    </div>
  );
}
