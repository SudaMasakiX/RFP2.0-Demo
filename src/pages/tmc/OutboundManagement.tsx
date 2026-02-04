import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Phone, 
  Clock, 
  CheckCircle2, 
  XCircle,
  Building2,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';

const outboundQueue = [
  { id: '1', hotel: '华住集团-上海区域', reason: '报价超时T+48H', priority: 'P0', attempts: 2, lastAttempt: '2025-01-15 10:30' },
  { id: '2', hotel: '亚朵酒店-杭州店', reason: '资料补齐超时', priority: 'P1', attempts: 1, lastAttempt: '2025-01-15 09:15' },
  { id: '3', hotel: '希尔顿酒店', reason: '验收失败未响应', priority: 'P0', attempts: 3, lastAttempt: '2025-01-14 16:45' },
];

const budgetStats = {
  total: 500,
  used: 312,
  remaining: 188,
  successRate: 68,
};

export default function OutboundManagement() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">外呼管理</h1>
            <p className="text-muted-foreground">外呼队列与预算控制</p>
          </div>

          {/* 预算与统计 */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">本月外呼预算</p>
                    <Badge variant="outline">{budgetStats.remaining} 次剩余</Badge>
                  </div>
                  <Progress value={(budgetStats.used / budgetStats.total) * 100} className="h-2" />
                  <p className="text-sm text-muted-foreground">
                    已使用 {budgetStats.used} / {budgetStats.total} 次
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">24</p>
                    <p className="text-sm text-muted-foreground">待外呼</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{budgetStats.successRate}%</p>
                    <p className="text-sm text-muted-foreground">接通成功率</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">5</p>
                    <p className="text-sm text-muted-foreground">超限降级</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="queue" className="space-y-4">
            <TabsList>
              <TabsTrigger value="queue">外呼队列</TabsTrigger>
              <TabsTrigger value="history">外呼记录</TabsTrigger>
              <TabsTrigger value="budget">预算配置</TabsTrigger>
            </TabsList>

            <TabsContent value="queue">
              <Card>
                <CardHeader>
                  <CardTitle>待外呼队列</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {outboundQueue.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <Badge className={item.priority === 'P0' ? 'bg-red-500' : 'bg-orange-500'}>
                            {item.priority}
                          </Badge>
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                            <Building2 className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-medium">{item.hotel}</p>
                            <p className="text-sm text-muted-foreground">{item.reason}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right text-sm">
                            <p className="text-muted-foreground">已尝试 {item.attempts} 次</p>
                            <p className="text-muted-foreground">{item.lastAttempt}</p>
                          </div>
                          <Button size="sm">
                            <Phone className="w-4 h-4 mr-1" />
                            外呼
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history">
              <Card>
                <CardHeader>
                  <CardTitle>外呼记录</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">查看历史外呼记录与结果...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="budget">
              <Card>
                <CardHeader>
                  <CardTitle>预算配置</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">配置项目外呼预算、超限降级策略...</p>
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
