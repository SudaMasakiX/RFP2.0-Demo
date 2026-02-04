import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { 
  Building2, 
  MapPin, 
  Users, 
  FileSignature,
  Plus,
  Search,
  Upload,
  MoreHorizontal
} from 'lucide-react';

const poiList = [
  { id: '1', name: '上海总部', address: '上海市浦东新区陆家嘴环路1000号', radius: '3km', hotels: 45 },
  { id: '2', name: '北京办公室', address: '北京市朝阳区建国路88号', radius: '3km', hotels: 38 },
  { id: '3', name: '杭州研发中心', address: '杭州市西湖区文三路269号', radius: '5km', hotels: 28 },
  { id: '4', name: '深圳分公司', address: '深圳市南山区科技园路1号', radius: '3km', hotels: 22 },
];

const signingEntities = [
  { id: '1', name: '腾讯科技（深圳）有限公司', type: '总公司', contracts: 156 },
  { id: '2', name: '腾讯科技（北京）有限公司', type: '分公司', contracts: 89 },
  { id: '3', name: '腾讯云计算（上海）有限责任公司', type: '子公司', contracts: 45 },
];

export default function OrganizationManagement() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">机构管理</h1>
            <p className="text-muted-foreground">管理POI、员工与签署主体</p>
          </div>

          {/* 统计概览 */}
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">45</p>
                    <p className="text-sm text-muted-foreground">POI总数</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">1,256</p>
                    <p className="text-sm text-muted-foreground">员工总数</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <FileSignature className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">3</p>
                    <p className="text-sm text-muted-foreground">签署主体</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="poi" className="space-y-4">
            <TabsList>
              <TabsTrigger value="poi">POI管理</TabsTrigger>
              <TabsTrigger value="employees">员工管理</TabsTrigger>
              <TabsTrigger value="entities">签署主体</TabsTrigger>
            </TabsList>

            <TabsContent value="poi">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>办公地点 (POI)</CardTitle>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input placeholder="搜索地点..." className="pl-9 w-64" />
                      </div>
                      <Button variant="outline">
                        <Upload className="w-4 h-4 mr-2" />
                        批量导入
                      </Button>
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        新增POI
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {poiList.map((poi) => (
                      <div key={poi.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <MapPin className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{poi.name}</p>
                            <p className="text-sm text-muted-foreground">{poi.address}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <Badge variant="outline">半径 {poi.radius}</Badge>
                            <p className="text-sm text-muted-foreground mt-1">覆盖 {poi.hotels} 家酒店</p>
                          </div>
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

            <TabsContent value="employees">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>员工管理</CardTitle>
                    <div className="flex items-center gap-2">
                      <Button variant="outline">
                        <Upload className="w-4 h-4 mr-2" />
                        批量导入
                      </Button>
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        新增员工
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">管理企业员工信息...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="entities">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>签署主体</CardTitle>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      新增主体
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {signingEntities.map((entity) => (
                      <div key={entity.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium">{entity.name}</p>
                            <Badge variant="outline" className="mt-1">{entity.type}</Badge>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <p className="text-sm text-muted-foreground">{entity.contracts} 份合同</p>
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
          </Tabs>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
