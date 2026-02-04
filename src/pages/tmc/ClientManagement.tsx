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
  Plus,
  MapPin,
  Users,
  FileText,
  Settings,
  MoreHorizontal
} from 'lucide-react';

const enterprises = [
  { id: '1', name: '腾讯科技', tier: 'VIP', poiCount: 45, projects: 3, status: 'active' },
  { id: '2', name: '阿里巴巴', tier: 'VIP', poiCount: 38, projects: 2, status: 'active' },
  { id: '3', name: '字节跳动', tier: 'Standard', poiCount: 28, projects: 2, status: 'active' },
  { id: '4', name: '京东集团', tier: 'Standard', poiCount: 22, projects: 1, status: 'active' },
];

const tierColors: Record<string, string> = {
  'VIP': 'bg-amber-100 text-amber-700',
  'Standard': 'bg-blue-100 text-blue-700',
  'Basic': 'bg-gray-100 text-gray-700',
};

export default function ClientManagement() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">客户管理</h1>
              <p className="text-muted-foreground">企业客户与POI管理</p>
            </div>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              新增客户
            </Button>
          </div>

          {/* 统计概览 */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">156</p>
                    <p className="text-sm text-muted-foreground">企业客户</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">23</p>
                    <p className="text-sm text-muted-foreground">VIP客户</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">1,245</p>
                    <p className="text-sm text-muted-foreground">POI总数</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">48</p>
                    <p className="text-sm text-muted-foreground">进行中项目</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="enterprises" className="space-y-4">
            <TabsList>
              <TabsTrigger value="enterprises">企业列表</TabsTrigger>
              <TabsTrigger value="poi">POI管理</TabsTrigger>
              <TabsTrigger value="config">差标配置</TabsTrigger>
            </TabsList>

            <TabsContent value="enterprises">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>企业客户列表</CardTitle>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input placeholder="搜索企业名称..." className="pl-9 w-64" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {enterprises.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                            <Building2 className="w-6 h-6" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{item.name}</p>
                              <Badge className={tierColors[item.tier]}>{item.tier}</Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {item.poiCount} 个POI
                              </span>
                              <span className="flex items-center gap-1">
                                <FileText className="w-3 h-3" />
                                {item.projects} 个项目
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <MapPin className="w-4 h-4 mr-1" />
                            POI管理
                          </Button>
                          <Button variant="outline" size="sm">
                            <Settings className="w-4 h-4 mr-1" />
                            配置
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

            <TabsContent value="poi">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>POI管理</CardTitle>
                    <div className="flex items-center gap-2">
                      <Button variant="outline">批量导入</Button>
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        新增POI
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">管理企业办公地点、热力圈半径配置...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="config">
              <Card>
                <CardHeader>
                  <CardTitle>差标配置</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">配置企业差旅标准、预算范围、审批设置...</p>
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
