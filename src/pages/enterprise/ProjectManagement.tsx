import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { 
  Plus, 
  Search, 
  Filter,
  FolderKanban,
  Calendar,
  Users,
  Building2,
  ArrowRight,
  Clock
} from 'lucide-react';

const projects = [
  { 
    id: '1', 
    name: '2026年度酒店协议新签项目', 
    type: 'new', 
    year: 2026, 
    status: 'in-progress',
    hotels: 156,
    progress: 65,
    owner: '张三',
    deadline: '2025-12-31'
  },
  { 
    id: '2', 
    name: '2026年度酒店协议续签项目', 
    type: 'renewal', 
    year: 2026, 
    status: 'in-progress',
    hotels: 89,
    progress: 80,
    owner: '李四',
    deadline: '2025-11-30'
  },
  { 
    id: '3', 
    name: 'Q1托管酒店上架项目', 
    type: 'managed', 
    year: 2026, 
    status: 'draft',
    hotels: 34,
    progress: 0,
    owner: '王五',
    deadline: '2026-01-15'
  },
];

const typeLabels: Record<string, { label: string; color: string }> = {
  new: { label: '新签', color: 'bg-emerald-100 text-emerald-700' },
  renewal: { label: '续签', color: 'bg-blue-100 text-blue-700' },
  managed: { label: '托管', color: 'bg-amber-100 text-amber-700' },
};

export default function ProjectManagement() {
  const navigate = useNavigate();

  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">项目管理</h1>
              <p className="text-muted-foreground">创建和管理协议签约项目</p>
            </div>
            <Button onClick={() => navigate('/enterprise/projects/create')}>
              <Plus className="w-4 h-4 mr-2" />
              新建项目
            </Button>
          </div>

          {/* 统计概览 */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FolderKanban className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">8</p>
                    <p className="text-sm text-muted-foreground">全部项目</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">3</p>
                    <p className="text-sm text-muted-foreground">进行中</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">279</p>
                    <p className="text-sm text-muted-foreground">涉及酒店</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">2</p>
                    <p className="text-sm text-muted-foreground">即将截止</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="all" className="space-y-4">
            <div className="flex items-center justify-between">
              <TabsList>
                <TabsTrigger value="all">全部项目</TabsTrigger>
                <TabsTrigger value="new">新签项目</TabsTrigger>
                <TabsTrigger value="renewal">续签项目</TabsTrigger>
                <TabsTrigger value="managed">托管项目</TabsTrigger>
              </TabsList>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="搜索项目..." className="pl-9 w-64" />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <TabsContent value="all">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {projects.map((project) => (
                      <div key={project.id} className="p-4 border rounded-lg hover:border-primary/50 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-start gap-3">
                            <Badge className={typeLabels[project.type].color}>
                              {typeLabels[project.type].label}
                            </Badge>
                            <div>
                              <p className="font-medium">{project.name}</p>
                              <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Building2 className="w-3 h-3" />
                                  {project.hotels} 家酒店
                                </span>
                                <span className="flex items-center gap-1">
                                  <Users className="w-3 h-3" />
                                  {project.owner}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  截止: {project.deadline}
                                </span>
                              </div>
                            </div>
                          </div>
                          <Badge variant={project.status === 'draft' ? 'outline' : 'secondary'}>
                            {project.status === 'draft' ? '草稿' : '进行中'}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3">
                          <Progress value={project.progress} className="flex-1 h-2" />
                          <span className="text-sm font-medium w-12">{project.progress}%</span>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => navigate(`/enterprise/projects/${project.id}`)}
                          >
                            进入项目 <ArrowRight className="w-4 h-4 ml-1" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="new">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">显示新签项目...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="renewal">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">显示续签项目...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="managed">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">显示托管项目...</p>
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
