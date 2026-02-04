import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { 
  Building2, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  XCircle,
  Eye,
  MoreHorizontal
} from 'lucide-react';

const pendingApprovals = [
  { id: '1', name: '上海星辰酒店', type: 'single', submittedAt: '2025-01-15', status: 'pending', contact: '张经理' },
  { id: '2', name: '华住集团-杭州区域', type: 'group', submittedAt: '2025-01-14', status: 'pending', contact: '李总' },
  { id: '3', name: '北京商务酒店', type: 'single', submittedAt: '2025-01-14', status: 'reviewing', contact: '王经理' },
];

const approvedSuppliers = [
  { id: '1', name: '亚朵酒店集团', type: 'group', approvedAt: '2025-01-10', hotels: 156, status: 'active' },
  { id: '2', name: '希尔顿酒店集团', type: 'group', approvedAt: '2025-01-08', hotels: 89, status: 'active' },
  { id: '3', name: '深圳湾景酒店', type: 'single', approvedAt: '2025-01-05', hotels: 1, status: 'active' },
];

export default function SupplierManagement() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">供应商管理</h1>
              <p className="text-muted-foreground">酒店/集团入驻审核与准入管理</p>
            </div>
          </div>

          {/* 统计概览 */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">12</p>
                    <p className="text-sm text-muted-foreground">待审核</p>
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
                    <p className="text-2xl font-bold">458</p>
                    <p className="text-sm text-muted-foreground">已开通</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">23</p>
                    <p className="text-sm text-muted-foreground">酒店集团</p>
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
                    <p className="text-2xl font-bold">5</p>
                    <p className="text-sm text-muted-foreground">已退回</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="pending" className="space-y-4">
            <TabsList>
              <TabsTrigger value="pending">待审核入驻</TabsTrigger>
              <TabsTrigger value="approved">已开通供应商</TabsTrigger>
              <TabsTrigger value="admission">准入管理</TabsTrigger>
            </TabsList>

            <TabsContent value="pending">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>待审核入驻申请</CardTitle>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input placeholder="搜索酒店名称..." className="pl-9 w-64" />
                      </div>
                      <Button variant="outline" size="icon">
                        <Filter className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {pendingApprovals.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                            <Building2 className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{item.name}</p>
                              <Badge variant="outline">{item.type === 'group' ? '集团' : '单体'}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              联系人: {item.contact} · 提交时间: {item.submittedAt}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={item.status === 'reviewing' ? 'secondary' : 'outline'}>
                            {item.status === 'reviewing' ? '审核中' : '待审核'}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            查看
                          </Button>
                          <Button size="sm">审核</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="approved">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>已开通供应商</CardTitle>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input placeholder="搜索供应商..." className="pl-9 w-64" />
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {approvedSuppliers.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{item.name}</p>
                              <Badge variant="outline">{item.type === 'group' ? '集团' : '单体'}</Badge>
                              <Badge className="bg-green-100 text-green-700">已开通</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              门店数: {item.hotels} · 开通时间: {item.approvedAt}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            详情
                          </Button>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="admission">
              <Card>
                <CardHeader>
                  <CardTitle>准入策略配置</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">配置酒店准入规则、间夜策略、履约策略等...</p>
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
