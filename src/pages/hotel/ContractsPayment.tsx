import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table';
import {
  Search,
  FileText,
  Download,
  Eye,
  PenTool,
  Clock,
  CheckCircle,
  AlertCircle,
  CreditCard,
  Building2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Contract {
  id: string;
  enterpriseName: string;
  projectName: string;
  status: 'pending' | 'active' | 'expired';
  signedDate?: string;
  expiryDate: string;
  value: number;
}

const contracts: Contract[] = [
  {
    id: '1',
    enterpriseName: '华为技术有限公司',
    projectName: '华为2026新签项目',
    status: 'pending',
    expiryDate: '2026-12-31',
    value: 580000,
  },
  {
    id: '2',
    enterpriseName: '字节跳动科技',
    projectName: '字节2025年度协议',
    status: 'active',
    signedDate: '2025-01-15',
    expiryDate: '2025-12-31',
    value: 890000,
  },
  {
    id: '3',
    enterpriseName: '腾讯科技',
    projectName: '腾讯2025续签协议',
    status: 'active',
    signedDate: '2025-03-01',
    expiryDate: '2026-02-28',
    value: 720000,
  },
  {
    id: '4',
    enterpriseName: '美团点评',
    projectName: '美团2024年度协议',
    status: 'expired',
    signedDate: '2024-01-01',
    expiryDate: '2024-12-31',
    value: 450000,
  },
];

const statusConfig = {
  pending: { label: '待签署', icon: Clock, className: 'bg-warning/10 text-warning border-warning/20' },
  active: { label: '生效中', icon: CheckCircle, className: 'bg-success/10 text-success border-success/20' },
  expired: { label: '已过期', icon: AlertCircle, className: 'bg-muted text-muted-foreground border-muted' },
};

export default function ContractsPayment() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">合同与支付</h1>
              <p className="text-muted-foreground text-sm mt-1">
                管理签署合同与支付信息
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            <div className="stat-card">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-warning" />
                <span className="text-sm text-muted-foreground">待签署</span>
              </div>
              <div className="text-2xl font-bold mt-1">3</div>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span className="text-sm text-muted-foreground">生效中</span>
              </div>
              <div className="text-2xl font-bold mt-1">12</div>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">已过期</span>
              </div>
              <div className="text-2xl font-bold mt-1">8</div>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">合同总额</span>
              </div>
              <div className="text-2xl font-bold mt-1">¥264万</div>
            </div>
          </div>

          <Tabs defaultValue="contracts" className="w-full">
            <TabsList>
              <TabsTrigger value="contracts">合同列表</TabsTrigger>
              <TabsTrigger value="payment">支付信息</TabsTrigger>
            </TabsList>

            <TabsContent value="contracts" className="mt-4">
              {/* Search */}
              <div className="section-card mb-4">
                <div className="relative max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="搜索企业、项目名称..."
                    className="pl-9"
                  />
                </div>
              </div>

              {/* Table */}
              <div className="section-card p-0 overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead className="w-[200px]">企业名称</TableHead>
                      <TableHead>项目名称</TableHead>
                      <TableHead>状态</TableHead>
                      <TableHead>签署日期</TableHead>
                      <TableHead>到期日期</TableHead>
                      <TableHead>合同金额</TableHead>
                      <TableHead className="text-right">操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {contracts.map((contract) => {
                      const status = statusConfig[contract.status];
                      const StatusIcon = status.icon;
                      return (
                        <TableRow key={contract.id} className="group hover:bg-muted/50">
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Building2 className="w-4 h-4 text-muted-foreground" />
                              <span className="font-medium">{contract.enterpriseName}</span>
                            </div>
                          </TableCell>
                          <TableCell>{contract.projectName}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className={cn('gap-1', status.className)}>
                              <StatusIcon className="w-3 h-3" />
                              {status.label}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {contract.signedDate || '-'}
                          </TableCell>
                          <TableCell>{contract.expiryDate}</TableCell>
                          <TableCell className="font-medium">
                            ¥{(contract.value / 10000).toFixed(1)}万
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              {contract.status === 'pending' ? (
                                <Button size="sm" className="gap-1">
                                  <PenTool className="w-3.5 h-3.5" />
                                  签署
                                </Button>
                              ) : (
                                <>
                                  <Button variant="ghost" size="sm" className="gap-1">
                                    <Eye className="w-3.5 h-3.5" />
                                    查看
                                  </Button>
                                  <Button variant="ghost" size="sm" className="gap-1">
                                    <Download className="w-3.5 h-3.5" />
                                    下载
                                  </Button>
                                </>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="payment" className="mt-4">
              <div className="section-card">
                <h3 className="font-semibold mb-4">支付信息</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-muted-foreground">开户银行</label>
                      <Input defaultValue="中国工商银行深圳分行" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">银行账号</label>
                      <Input defaultValue="4000 **** **** 1234" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">账户名称</label>
                      <Input defaultValue="深圳XX酒店管理有限公司" className="mt-1" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-muted-foreground">开票信息 - 公司名称</label>
                      <Input defaultValue="深圳XX酒店管理有限公司" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">税号</label>
                      <Input defaultValue="91440300XXXXXXXX" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">开票地址</label>
                      <Input defaultValue="深圳市福田区XX路XX号" className="mt-1" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end mt-6 pt-4 border-t border-border/50">
                  <Button>保存信息</Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
