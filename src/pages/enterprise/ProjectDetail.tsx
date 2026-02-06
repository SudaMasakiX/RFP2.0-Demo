import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Calendar, 
  Users, 
  FileText,
  Plus
} from 'lucide-react';
import { BatchListPanel } from '@/components/enterprise/batch/BatchListPanel';
import { BatchDetailPanel } from '@/components/enterprise/batch/BatchDetailPanel';
import { CreateBatchWizard } from '@/components/enterprise/batch/CreateBatchWizard';
import { ProjectBatch } from '@/types/batch';
import { toast } from 'sonner';

const projectInfo = {
  id: 'PRJ-2026-001',
  name: '2026年度酒店协议新签项目',
  type: 'new' as const,
  year: 2026,
  status: 'in-progress',
  owner: '张三',
  createdAt: '2025-01-15',
  deadline: '2025-12-31',
};

// 新建项目后自动生成的初始批次
const mockBatches: ProjectBatch[] = [
  {
    id: 'b0',
    projectId: 'PRJ-2026-001',
    batchNumber: 'BATCH-2026-INIT',
    type: 'renewal',
    track: 'standard',
    status: 'pending-validation',
    name: '初始酒店批次',
    hotelCount: 8,
    quickTrackCount: 3,
    standardTrackCount: 5,
    listVersion: 'v1.0',
    milestones: [
      { id: 'm0', name: '准入判定完成', type: 'reach-out', deadline: '2025-02-20', status: 'in-progress' },
      { id: 'm1', name: '触达截止', type: 'reach-out', deadline: '2025-02-28', status: 'pending' },
    ],
    createdAt: '2025-02-01',
    updatedAt: '2025-02-05',
  },
  {
    id: 'b1',
    projectId: 'PRJ-2026-001',
    batchNumber: 'BATCH-2026-R01',
    type: 'renewal',
    track: 'standard',
    status: 'in-progress',
    name: '2026年Q1续约批次',
    hotelCount: 45,
    quickTrackCount: 18,
    standardTrackCount: 27,
    frozenAt: '2025-02-01',
    listVersion: 'v1.2',
    previousAgreementVersion: 'AGR-2025',
    managerName: '李四',
    milestones: [
      { id: 'm1', name: '触达截止', type: 'reach-out', deadline: '2025-02-15', status: 'in-progress' },
      { id: 'm2', name: '变更提交', type: 'change-submit', deadline: '2025-02-28', status: 'pending' },
    ],
    createdAt: '2025-02-01',
    updatedAt: '2025-02-05',
  },
  {
    id: 'b2',
    projectId: 'PRJ-2026-001',
    batchNumber: 'BATCH-2026-M01',
    type: 'managed',
    track: 'standard',
    status: 'pending-validation',
    name: '托管酒店上架批次',
    hotelCount: 23,
    quickTrackCount: 15,
    standardTrackCount: 8,
    listVersion: 'v1.0',
    importFileVersion: 'v1.0',
    cleaningVersion: 'v1.0',
    milestones: [
      { id: 'm3', name: '资料补齐截止', type: 'data-completion', deadline: '2025-02-20', status: 'pending' },
    ],
    createdAt: '2025-02-03',
    updatedAt: '2025-02-03',
  },
];

export default function ProjectDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [batches, setBatches] = useState<ProjectBatch[]>(mockBatches);
  const [selectedBatch, setSelectedBatch] = useState<ProjectBatch | null>(null);
  const [createBatchOpen, setCreateBatchOpen] = useState(false);

  const handleViewBatch = (batch: ProjectBatch) => {
    setSelectedBatch(batch);
  };

  const handleBackToBatchList = () => {
    setSelectedBatch(null);
  };

  // 如果选中了某个批次，显示批次详情（包含准入判定）
  if (selectedBatch) {
    return (
      <>
        <AppLayout>
          <BatchDetailPanel 
            batch={selectedBatch}
            onBack={handleBackToBatchList}
          />
        </AppLayout>
        <RoleSwitcher />
      </>
    );
  }

  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => navigate('/enterprise/projects')}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold">{projectInfo.name}</h1>
                  <Badge variant="secondary">进行中</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                  <span className="flex items-center gap-1">
                    <FileText className="w-3 h-3" />
                    {projectInfo.id}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {projectInfo.owner}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    截止: {projectInfo.deadline}
                  </span>
                </div>
              </div>
            </div>
            <Button onClick={() => setCreateBatchOpen(true)} className="gap-1">
              <Plus className="w-4 h-4" />
              新建批次
            </Button>
          </div>

          {/* Project Overview Cards */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-4">
                <div className="text-center">
                  <p className="text-3xl font-bold">{batches.length}</p>
                  <p className="text-sm text-muted-foreground">批次总数</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-amber-600">
                    {batches.filter(b => b.status === 'in-progress' || b.status === 'pending-validation').length}
                  </p>
                  <p className="text-sm text-muted-foreground">进行中批次</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-emerald-600">
                    {batches.reduce((acc, b) => acc + b.hotelCount, 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">涉及酒店</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-600">
                    {batches.reduce((acc, b) => acc + b.quickTrackCount, 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">快速通道酒店</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Batch List */}
          <BatchListPanel 
            batches={batches}
            onViewBatch={handleViewBatch}
            onCreateBatch={() => setCreateBatchOpen(true)}
          />

          {/* Help Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">批次管理说明</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="text-muted-foreground">
                每个项目由多个批次组成，每个批次包含一组酒店。点击批次可进入准入判定流程，对酒店进行筛选和处理。
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="font-medium text-blue-700">续签批次</p>
                  <p className="text-xs text-blue-600 mt-1">
                    针对即将到期的协议酒店，支持快速续签和标准续签两种通道
                  </p>
                </div>
                <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="font-medium text-amber-700">托管上架批次</p>
                  <p className="text-xs text-amber-600 mt-1">
                    针对需要上架的托管酒店，支持Excel导入和数据清洗
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <CreateBatchWizard 
          open={createBatchOpen}
          onOpenChange={setCreateBatchOpen}
          projectId={projectInfo.id}
          projectType={projectInfo.type}
        />
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
