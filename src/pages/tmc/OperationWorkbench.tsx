import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Clock, 
  AlertTriangle, 
  Phone, 
  CheckCircle2, 
  ArrowRight,
  Users,
  Building2,
  FileText,
  MessageSquare
} from 'lucide-react';

const queueTasks = [
  { id: '1', type: 'quote', title: '华住集团报价超时', hotel: '华住集团', priority: 'P0', slaRemaining: '2h', enterprise: '腾讯科技' },
  { id: '2', type: 'data', title: '签署主体资料待补齐', hotel: '亚朵酒店', priority: 'P1', slaRemaining: '6h', enterprise: '阿里巴巴' },
  { id: '3', type: 'verify', title: '验收失败待修复', hotel: '希尔顿酒店', priority: 'P0', slaRemaining: '4h', enterprise: '字节跳动' },
  { id: '4', type: 'negotiate', title: '议价任务待跟进', hotel: '万豪酒店', priority: 'P2', slaRemaining: '12h', enterprise: '京东集团' },
];

const priorityColors: Record<string, string> = {
  'P0': 'bg-red-500 text-white',
  'P1': 'bg-orange-500 text-white',
  'P2': 'bg-blue-500 text-white',
};

const typeIcons: Record<string, React.ReactNode> = {
  quote: <FileText className="w-4 h-4" />,
  data: <Users className="w-4 h-4" />,
  verify: <CheckCircle2 className="w-4 h-4" />,
  negotiate: <MessageSquare className="w-4 h-4" />,
};

export default function OperationWorkbench() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">运营工作台</h1>
            <p className="text-muted-foreground">队列化任务处理中心</p>
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">待处理任务</p>
                    <p className="text-3xl font-bold">47</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">P0 紧急任务</p>
                    <p className="text-3xl font-bold text-red-600">8</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">外呼队列</p>
                    <p className="text-3xl font-bold">12</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">今日完成</p>
                    <p className="text-3xl font-bold text-green-600">23</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 任务队列 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>任务队列</span>
                <div className="flex gap-2">
                  <Badge variant="outline">按优先级排序</Badge>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {queueTasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <Badge className={priorityColors[task.priority]}>{task.priority}</Badge>
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                        {typeIcons[task.type]}
                      </div>
                      <div>
                        <p className="font-medium">{task.title}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Building2 className="w-3 h-3" />
                          <span>{task.hotel}</span>
                          <span>•</span>
                          <span>{task.enterprise}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">SLA剩余</p>
                        <p className={`font-medium ${task.priority === 'P0' ? 'text-red-600' : ''}`}>{task.slaRemaining}</p>
                      </div>
                      <Button size="sm">
                        处理 <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
