import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Plus, 
  Building2,
  ArrowRight,
  Calendar,
  Users
} from 'lucide-react';

const projects = [
  { 
    id: '1', 
    name: '中国移动2025年RFP项目', 
    year: 2025, 
    status: 'completed',
    hotels: 312,
    progress: 100,
    owner: '张三',
    deadline: '2025-06-30',
    batches: 3,
  },
  { 
    id: '2', 
    name: '中国移动2026年RFP项目', 
    year: 2026, 
    status: 'in-progress',
    hotels: 186,
    progress: 35,
    owner: '张三',
    deadline: '2026-03-31',
    batches: 1,
  },
];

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

          <div className="space-y-3">
            {projects.map((project) => (
              <Card 
                key={project.id} 
                className="hover:border-primary/30 transition-colors cursor-pointer"
                onClick={() => navigate(`/enterprise/projects/${project.id}`)}
              >
                <CardContent className="py-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-base">{project.name}</span>
                      <Badge 
                        variant={project.status === 'completed' ? 'secondary' : 'outline'} 
                        className="text-xs font-normal"
                      >
                        {project.status === 'completed' ? '已完成' : '进行中'}
                      </Badge>
                    </div>
                    <Button variant="ghost" size="sm" className="text-muted-foreground gap-1">
                      进入项目 <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5" />
                      {project.hotels} 家酒店
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      {project.owner}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      截止 {project.deadline}
                    </span>
                    <span>{project.batches} 个批次</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Progress value={project.progress} className="flex-1 h-1.5" />
                    <span className="text-xs text-muted-foreground w-8">{project.progress}%</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
