import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Plus,
  User,
  Mail,
  Phone,
  Shield,
  MoreHorizontal,
  Pencil,
  Trash2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SubAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'manager' | 'sales' | 'reservation';
  status: 'active' | 'inactive';
  lastLogin: string;
  permissions: string[];
}

const accounts: SubAccount[] = [
  {
    id: '1',
    name: '张总经理',
    email: 'zhang@hotel.com',
    phone: '138****1234',
    role: 'manager',
    status: 'active',
    lastLogin: '2026-01-28 10:30',
    permissions: ['全部权限'],
  },
  {
    id: '2',
    name: '李销售',
    email: 'li@hotel.com',
    phone: '139****5678',
    role: 'sales',
    status: 'active',
    lastLogin: '2026-01-27 16:45',
    permissions: ['报价管理', '议价', '模版库'],
  },
  {
    id: '3',
    name: '王预订',
    email: 'wang@hotel.com',
    phone: '137****9012',
    role: 'reservation',
    status: 'active',
    lastLogin: '2026-01-28 09:15',
    permissions: ['履约监控', '房态管理'],
  },
  {
    id: '4',
    name: '赵经理',
    email: 'zhao@hotel.com',
    phone: '136****3456',
    role: 'sales',
    status: 'inactive',
    lastLogin: '2026-01-15 14:20',
    permissions: ['报价管理'],
  },
];

const roleConfig = {
  manager: { label: '总经理', className: 'bg-primary/10 text-primary border-primary/20' },
  sales: { label: '销售总监', className: 'bg-info/10 text-info border-info/20' },
  reservation: { label: '预订部', className: 'bg-warning/10 text-warning border-warning/20' },
};

export default function AccountManagement() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">账号管理</h1>
              <p className="text-muted-foreground text-sm mt-1">
                管理子账号与权限配置
              </p>
            </div>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              添加账号
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="stat-card">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">总账号数</span>
              </div>
              <div className="text-2xl font-bold mt-1">4</div>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-success" />
                <span className="text-sm text-muted-foreground">活跃账号</span>
              </div>
              <div className="text-2xl font-bold mt-1">3</div>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">停用账号</span>
              </div>
              <div className="text-2xl font-bold mt-1">1</div>
            </div>
          </div>

          {/* Account Table */}
          <div className="section-card p-0 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="w-[180px]">账号名称</TableHead>
                  <TableHead>联系方式</TableHead>
                  <TableHead>角色</TableHead>
                  <TableHead>权限</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>最后登录</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {accounts.map((account) => {
                  const role = roleConfig[account.role];
                  return (
                    <TableRow key={account.id} className="group hover:bg-muted/50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                            <User className="w-4 h-4 text-muted-foreground" />
                          </div>
                          <span className="font-medium">{account.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Mail className="w-3 h-3" />
                            {account.email}
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Phone className="w-3 h-3" />
                            {account.phone}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn('text-xs', role.className)}>
                          {role.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {account.permissions.map((perm, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {perm}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch checked={account.status === 'active'} />
                          <span className={cn(
                            'text-sm',
                            account.status === 'active' ? 'text-success' : 'text-muted-foreground'
                          )}>
                            {account.status === 'active' ? '启用' : '停用'}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {account.lastLogin}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="sm" className="gap-1">
                            <Pencil className="w-3.5 h-3.5" />
                            编辑
                          </Button>
                          <Button variant="ghost" size="sm" className="text-destructive gap-1">
                            <Trash2 className="w-3.5 h-3.5" />
                            删除
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {/* Permission Settings */}
          <div className="section-card">
            <h3 className="font-semibold mb-4">权限配置说明</h3>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="p-4 rounded-lg bg-muted/50">
                <div className="font-medium mb-2">总经理</div>
                <p className="text-muted-foreground">拥有全部权限，包括账号管理、合同签署、支付信息维护等核心功能</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <div className="font-medium mb-2">销售总监</div>
                <p className="text-muted-foreground">可进行报价管理、议价、模版配置，无法进行合同签署和账号管理</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <div className="font-medium mb-2">预订部</div>
                <p className="text-muted-foreground">可查看履约监控、管理房态日历，无法进行报价和议价操作</p>
              </div>
            </div>
          </div>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
