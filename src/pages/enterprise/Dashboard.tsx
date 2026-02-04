import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Building2, 
  FileText, 
  CheckCircle2, 
  Clock,
  TrendingUp,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

const projectBatches = [
  { id: '1', name: '2026年度新签项目', type: 'new', progress: 65, status: 'on-track', hotels: 156 },
  { id: '2', name: '2026年度续签项目', type: 'renewal', progress: 80, status: 'on-track', hotels: 89 },
  { id: '3', name: 'Q1托管上架批次', type: 'managed', progress: 45, status: 'at-risk', hotels: 34 },
];

const agreementStats = {
  total: 458,
  active: 412,
  expiring: 35,
  expired: 11,
};

export default function EnterpriseDashboard() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">工作台</h1>
            <p className="text-muted-foreground">采购决策与管理中心</p>
          </div>

          {/* KPI概览 */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{agreementStats.total}</p>
                    <p className="text-sm text-muted-foreground">协议酒店总数</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{agreementStats.active}</p>
                    <p className="text-sm text-muted-foreground">生效中</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{agreementStats.expiring}</p>
                    <p className="text-sm text-muted-foreground">即将到期</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">92%</p>
                    <p className="text-sm text-muted-foreground">履约健康度</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 项目批次进度 */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>项目批次进度</CardTitle>
                <Button variant="outline" size="sm">
                  查看全部 <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {projectBatches.map((batch) => (
                  <div key={batch.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className={
                          batch.type === 'new' ? 'bg-emerald-100 text-emerald-700' :
                          batch.type === 'renewal' ? 'bg-blue-100 text-blue-700' :
                          'bg-amber-100 text-amber-700'
                        }>
                          {batch.type === 'new' ? '新签' : batch.type === 'renewal' ? '续签' : '托管'}
                        </Badge>
                        <span className="font-medium">{batch.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-foreground">{batch.hotels} 家酒店</span>
                        {batch.status === 'at-risk' && (
                          <Badge variant="outline" className="bg-orange-100 text-orange-700">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            风险
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress value={batch.progress} className="flex-1 h-2" />
                      <span className="text-sm font-medium w-12">{batch.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
