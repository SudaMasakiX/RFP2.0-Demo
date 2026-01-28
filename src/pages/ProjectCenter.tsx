import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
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
  Search,
  Filter,
  Plus,
  ChevronRight,
  AlertTriangle,
  Clock,
  User,
  MoreHorizontal,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type RiskLevel = 'low' | 'medium' | 'high';
type ProjectType = 'new' | 'renewal' | 'managed';

interface Project {
  id: string;
  name: string;
  enterprise: string;
  type: ProjectType;
  batchCount: number;
  currentBatch: number;
  stage: string;
  riskLevel: RiskLevel;
  overdueTasks: number;
  owner: string;
  dueDate: string;
  progress: number;
}

const projects: Project[] = [
  {
    id: '1',
    name: '华为2026新签项目',
    enterprise: '华为技术有限公司',
    type: 'new',
    batchCount: 3,
    currentBatch: 2,
    stage: '报价中',
    riskLevel: 'low',
    overdueTasks: 0,
    owner: '张经理',
    dueDate: '2026-03-15',
    progress: 40,
  },
  {
    id: '2',
    name: '字节跳动2026新签',
    enterprise: '字节跳动科技有限公司',
    type: 'new',
    batchCount: 4,
    currentBatch: 2,
    stage: '议价中',
    riskLevel: 'high',
    overdueTasks: 5,
    owner: '赵经理',
    dueDate: '2026-04-01',
    progress: 35,
  },
  {
    id: '3',
    name: '腾讯2026续签项目',
    enterprise: '腾讯科技有限公司',
    type: 'renewal',
    batchCount: 2,
    currentBatch: 1,
    stage: '待报价',
    riskLevel: 'medium',
    overdueTasks: 3,
    owner: '李经理',
    dueDate: '2026-02-28',
    progress: 20,
  },
  {
    id: '4',
    name: '美团2026续签项目',
    enterprise: '美团点评科技有限公司',
    type: 'renewal',
    batchCount: 3,
    currentBatch: 3,
    stage: '待签署',
    riskLevel: 'low',
    overdueTasks: 0,
    owner: '孙经理',
    dueDate: '2026-03-20',
    progress: 80,
  },
  {
    id: '5',
    name: '阿里托管项目',
    enterprise: '阿里巴巴集团',
    type: 'managed',
    batchCount: 5,
    currentBatch: 4,
    stage: '待上线',
    riskLevel: 'medium',
    overdueTasks: 2,
    owner: '王经理',
    dueDate: '2026-02-15',
    progress: 75,
  },
  {
    id: '6',
    name: '京东托管项目',
    enterprise: '京东集团',
    type: 'managed',
    batchCount: 2,
    currentBatch: 2,
    stage: '履约中',
    riskLevel: 'low',
    overdueTasks: 0,
    owner: '周经理',
    dueDate: '2026-03-10',
    progress: 90,
  },
];

const riskColors: Record<RiskLevel, string> = {
  low: 'bg-success',
  medium: 'bg-warning',
  high: 'bg-destructive',
};

const stageColors: Record<string, string> = {
  '待报价': 'bg-info/10 text-info border-info/20',
  '报价中': 'bg-info/10 text-info border-info/20',
  '议价中': 'bg-warning/10 text-warning border-warning/20',
  '待签署': 'bg-portal-accent/10 text-portal-accent border-portal-accent/20',
  '待上线': 'bg-portal-accent/10 text-portal-accent border-portal-accent/20',
  '履约中': 'bg-success/10 text-success border-success/20',
};

export default function ProjectCenter() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">项目中心</h1>
              <p className="text-muted-foreground text-sm mt-1">
                管理所有项目与批次执行进度
              </p>
            </div>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              新建项目
            </Button>
          </div>

          {/* Filters */}
          <div className="section-card">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="relative flex-1 min-w-[240px] max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="搜索项目名称、企业..."
                  className="pl-9"
                />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="企业" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部企业</SelectItem>
                  <SelectItem value="huawei">华为</SelectItem>
                  <SelectItem value="bytedance">字节跳动</SelectItem>
                  <SelectItem value="tencent">腾讯</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="年份" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部年份</SelectItem>
                  <SelectItem value="2026">2026</SelectItem>
                  <SelectItem value="2025">2025</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="阶段" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部阶段</SelectItem>
                  <SelectItem value="quote">待报价</SelectItem>
                  <SelectItem value="negotiate">议价中</SelectItem>
                  <SelectItem value="sign">待签署</SelectItem>
                  <SelectItem value="launch">待上线</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="风险等级" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部风险</SelectItem>
                  <SelectItem value="high">高风险</SelectItem>
                  <SelectItem value="medium">中风险</SelectItem>
                  <SelectItem value="low">低风险</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Project Tabs & Table */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList>
              <TabsTrigger value="all">全部项目 (6)</TabsTrigger>
              <TabsTrigger value="new">新签 (2)</TabsTrigger>
              <TabsTrigger value="renewal">续签 (2)</TabsTrigger>
              <TabsTrigger value="managed">托管 (2)</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-4">
              <div className="section-card p-0 overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead className="w-[250px]">项目名称</TableHead>
                      <TableHead>批次进度</TableHead>
                      <TableHead>当前阶段</TableHead>
                      <TableHead>风险</TableHead>
                      <TableHead>超期任务</TableHead>
                      <TableHead>负责人</TableHead>
                      <TableHead>截止日期</TableHead>
                      <TableHead className="text-right">操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {projects.map((project) => (
                      <TableRow key={project.id} className="group cursor-pointer hover:bg-muted/50">
                        <TableCell>
                          <div>
                            <div className="font-medium">{project.name}</div>
                            <div className="text-xs text-muted-foreground">{project.enterprise}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3 min-w-[120px]">
                            <Progress value={project.progress} className="h-2 flex-1" />
                            <span className="text-xs text-muted-foreground whitespace-nowrap">
                              {project.currentBatch}/{project.batchCount}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={cn(
                            'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border',
                            stageColors[project.stage] || 'bg-muted text-muted-foreground'
                          )}>
                            {project.stage}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className={cn('w-2 h-2 rounded-full', riskColors[project.riskLevel])} />
                            <span className="text-sm capitalize">
                              {project.riskLevel === 'high' ? '高' : project.riskLevel === 'medium' ? '中' : '低'}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {project.overdueTasks > 0 ? (
                            <div className="flex items-center gap-1 text-destructive">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              <span className="font-medium">{project.overdueTasks}</span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                              <User className="w-3 h-3 text-muted-foreground" />
                            </div>
                            <span className="text-sm">{project.owner}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="w-3.5 h-3.5" />
                            {project.dueDate}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="sm">
                              催办
                            </Button>
                            <Button variant="ghost" size="sm">
                              转派
                            </Button>
                            <Button variant="ghost" size="sm" className="gap-1">
                              进入
                              <ChevronRight className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            {/* Other tabs would filter the same table */}
            <TabsContent value="new" className="mt-4">
              <div className="section-card p-0 overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead className="w-[250px]">项目名称</TableHead>
                      <TableHead>批次进度</TableHead>
                      <TableHead>当前阶段</TableHead>
                      <TableHead>风险</TableHead>
                      <TableHead>超期任务</TableHead>
                      <TableHead>负责人</TableHead>
                      <TableHead>截止日期</TableHead>
                      <TableHead className="text-right">操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {projects.filter(p => p.type === 'new').map((project) => (
                      <TableRow key={project.id} className="group cursor-pointer hover:bg-muted/50">
                        <TableCell>
                          <div>
                            <div className="font-medium">{project.name}</div>
                            <div className="text-xs text-muted-foreground">{project.enterprise}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3 min-w-[120px]">
                            <Progress value={project.progress} className="h-2 flex-1" />
                            <span className="text-xs text-muted-foreground whitespace-nowrap">
                              {project.currentBatch}/{project.batchCount}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={cn(
                            'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border',
                            stageColors[project.stage] || 'bg-muted text-muted-foreground'
                          )}>
                            {project.stage}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className={cn('w-2 h-2 rounded-full', riskColors[project.riskLevel])} />
                            <span className="text-sm capitalize">
                              {project.riskLevel === 'high' ? '高' : project.riskLevel === 'medium' ? '中' : '低'}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {project.overdueTasks > 0 ? (
                            <div className="flex items-center gap-1 text-destructive">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              <span className="font-medium">{project.overdueTasks}</span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                              <User className="w-3 h-3 text-muted-foreground" />
                            </div>
                            <span className="text-sm">{project.owner}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="w-3.5 h-3.5" />
                            {project.dueDate}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="sm">催办</Button>
                            <Button variant="ghost" size="sm">转派</Button>
                            <Button variant="ghost" size="sm" className="gap-1">
                              进入<ChevronRight className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="renewal" className="mt-4">
              <div className="section-card p-0 overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead className="w-[250px]">项目名称</TableHead>
                      <TableHead>批次进度</TableHead>
                      <TableHead>当前阶段</TableHead>
                      <TableHead>风险</TableHead>
                      <TableHead>超期任务</TableHead>
                      <TableHead>负责人</TableHead>
                      <TableHead>截止日期</TableHead>
                      <TableHead className="text-right">操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {projects.filter(p => p.type === 'renewal').map((project) => (
                      <TableRow key={project.id} className="group cursor-pointer hover:bg-muted/50">
                        <TableCell>
                          <div>
                            <div className="font-medium">{project.name}</div>
                            <div className="text-xs text-muted-foreground">{project.enterprise}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3 min-w-[120px]">
                            <Progress value={project.progress} className="h-2 flex-1" />
                            <span className="text-xs text-muted-foreground whitespace-nowrap">
                              {project.currentBatch}/{project.batchCount}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={cn(
                            'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border',
                            stageColors[project.stage] || 'bg-muted text-muted-foreground'
                          )}>
                            {project.stage}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className={cn('w-2 h-2 rounded-full', riskColors[project.riskLevel])} />
                            <span className="text-sm capitalize">
                              {project.riskLevel === 'high' ? '高' : project.riskLevel === 'medium' ? '中' : '低'}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {project.overdueTasks > 0 ? (
                            <div className="flex items-center gap-1 text-destructive">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              <span className="font-medium">{project.overdueTasks}</span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                              <User className="w-3 h-3 text-muted-foreground" />
                            </div>
                            <span className="text-sm">{project.owner}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="w-3.5 h-3.5" />
                            {project.dueDate}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="sm">催办</Button>
                            <Button variant="ghost" size="sm">转派</Button>
                            <Button variant="ghost" size="sm" className="gap-1">
                              进入<ChevronRight className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="managed" className="mt-4">
              <div className="section-card p-0 overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead className="w-[250px]">项目名称</TableHead>
                      <TableHead>批次进度</TableHead>
                      <TableHead>当前阶段</TableHead>
                      <TableHead>风险</TableHead>
                      <TableHead>超期任务</TableHead>
                      <TableHead>负责人</TableHead>
                      <TableHead>截止日期</TableHead>
                      <TableHead className="text-right">操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {projects.filter(p => p.type === 'managed').map((project) => (
                      <TableRow key={project.id} className="group cursor-pointer hover:bg-muted/50">
                        <TableCell>
                          <div>
                            <div className="font-medium">{project.name}</div>
                            <div className="text-xs text-muted-foreground">{project.enterprise}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3 min-w-[120px]">
                            <Progress value={project.progress} className="h-2 flex-1" />
                            <span className="text-xs text-muted-foreground whitespace-nowrap">
                              {project.currentBatch}/{project.batchCount}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={cn(
                            'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border',
                            stageColors[project.stage] || 'bg-muted text-muted-foreground'
                          )}>
                            {project.stage}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className={cn('w-2 h-2 rounded-full', riskColors[project.riskLevel])} />
                            <span className="text-sm capitalize">
                              {project.riskLevel === 'high' ? '高' : project.riskLevel === 'medium' ? '中' : '低'}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {project.overdueTasks > 0 ? (
                            <div className="flex items-center gap-1 text-destructive">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              <span className="font-medium">{project.overdueTasks}</span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                              <User className="w-3 h-3 text-muted-foreground" />
                            </div>
                            <span className="text-sm">{project.owner}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="w-3.5 h-3.5" />
                            {project.dueDate}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="sm">催办</Button>
                            <Button variant="ghost" size="sm">转派</Button>
                            <Button variant="ghost" size="sm" className="gap-1">
                              进入<ChevronRight className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
