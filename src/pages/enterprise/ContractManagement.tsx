import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { 
  FileSignature, 
  Search, 
  Filter,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  Download
} from 'lucide-react';

const contracts = [
  { id: '1', hotel: '华住集团-上海区域', signDate: '2025-01-10', expireDate: '2025-12-31', status: 'active', version: 'V2025-001' },
  { id: '2', hotel: '亚朵酒店-杭州店', signDate: '2025-01-08', expireDate: '2025-12-31', status: 'active', version: 'V2025-002' },
  { id: '3', hotel: '希尔顿酒店', signDate: '2025-01-05', expireDate: '2025-06-30', status: 'expiring', version: 'V2025-003' },
  { id: '4', hotel: '万豪酒店', signDate: '2024-12-15', expireDate: '2025-03-31', status: 'expiring', version: 'V2024-045' },
];

const statusConfig: Record<string, { label: string; color: string }> = {
  active: { label: '生效中', color: 'bg-green-100 text-green-700' },
  expiring: { label: '即将到期', color: 'bg-orange-100 text-orange-700' },
  expired: { label: '已到期', color: 'bg-red-100 text-red-700' },
  pending: { label: '待签署', color: 'bg-blue-100 text-blue-700' },
};

export default function ContractManagement() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">合同管理</h1>
            <p className="text-muted-foreground">管理协议合同与电子签章</p>
          </div>

          {/* 统计概览 */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileSignature className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">458</p>
                    <p className="text-sm text-muted-foreground">合同总数</p>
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
                    <p className="text-2xl font-bold">412</p>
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
                    <p className="text-2xl font-bold">35</p>
                    <p className="text-sm text-muted-foreground">即将到期</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <FileSignature className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">12</p>
                    <p className="text-sm text-muted-foreground">待签署</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="all" className="space-y-4">
            <div className="flex items-center justify-between">
              <TabsList>
                <TabsTrigger value="all">全部合同</TabsTrigger>
                <TabsTrigger value="pending">待签署</TabsTrigger>
                <TabsTrigger value="expiring">即将到期</TabsTrigger>
              </TabsList>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="搜索合同..." className="pl-9 w-64" />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <TabsContent value="all">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    {contracts.map((contract) => (
                      <div key={contract.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                            <Building2 className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{contract.hotel}</p>
                              <Badge className={statusConfig[contract.status].color}>
                                {statusConfig[contract.status].label}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                              <span>合同编号: {contract.version}</span>
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {contract.signDate} ~ {contract.expireDate}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            查看
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-1" />
                            下载
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pending">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">显示待签署合同...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="expiring">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">显示即将到期合同...</p>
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
