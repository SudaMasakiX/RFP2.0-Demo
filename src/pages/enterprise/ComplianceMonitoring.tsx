import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle,
  Building2,
  TrendingUp,
  TrendingDown,
  ArrowRight
} from 'lucide-react';

const complianceStats = {
  healthScore: 92,
  compliant: 412,
  atRisk: 35,
  violation: 11,
};

const riskHotels = [
  { id: '1', name: '某某酒店', issue: '价格超标', severity: 'high', days: 5 },
  { id: '2', name: '某某酒店', issue: '服务投诉', severity: 'medium', days: 3 },
  { id: '3', name: '某某酒店', issue: '预订拒绝', severity: 'low', days: 2 },
];

const severityConfig: Record<string, { label: string; color: string }> = {
  high: { label: '高风险', color: 'bg-red-100 text-red-700' },
  medium: { label: '中风险', color: 'bg-orange-100 text-orange-700' },
  low: { label: '低风险', color: 'bg-yellow-100 text-yellow-700' },
};

export default function EnterpriseComplianceMonitoring() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">履约监控</h1>
            <p className="text-muted-foreground">协议酒店履约健康度与风险预警</p>
          </div>

          {/* 健康度概览 */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-3">
                    <svg className="w-24 h-24 transform -rotate-90">
                      <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="none" className="text-muted" />
                      <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="none" 
                        className="text-green-500" 
                        strokeDasharray={`${complianceStats.healthScore * 2.51} 251`} 
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold">{complianceStats.healthScore}%</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">整体健康度</p>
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
                    <p className="text-2xl font-bold">{complianceStats.compliant}</p>
                    <p className="text-sm text-muted-foreground">履约正常</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{complianceStats.atRisk}</p>
                    <p className="text-sm text-muted-foreground">风险预警</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{complianceStats.violation}</p>
                    <p className="text-sm text-muted-foreground">违约处理</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="risks" className="space-y-4">
            <TabsList>
              <TabsTrigger value="risks">风险预警</TabsTrigger>
              <TabsTrigger value="issues">问题单</TabsTrigger>
              <TabsTrigger value="reports">履约报告</TabsTrigger>
            </TabsList>

            <TabsContent value="risks">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>风险酒店列表</CardTitle>
                    <Button variant="outline" size="sm">
                      导出报告 <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {riskHotels.map((hotel) => (
                      <div key={hotel.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                            <Building2 className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{hotel.name}</p>
                              <Badge className={severityConfig[hotel.severity].color}>
                                {severityConfig[hotel.severity].label}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              问题类型: {hotel.issue} · 持续 {hotel.days} 天
                            </p>
                          </div>
                        </div>
                        <Button size="sm">处理</Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="issues">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">显示问题单列表...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">显示履约报告...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
