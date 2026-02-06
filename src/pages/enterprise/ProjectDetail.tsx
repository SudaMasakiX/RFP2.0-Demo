import { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  Building2, 
  Calendar, 
  Users, 
  Clock,
  CheckCircle2,
  FileText,
  RefreshCw,
  Plus
} from 'lucide-react';
import { AdmissionStatsCards } from '@/components/enterprise/admission/AdmissionStatsCards';
import { HotelAdmissionTable } from '@/components/enterprise/admission/HotelAdmissionTable';
import { BatchActionBar } from '@/components/enterprise/admission/BatchActionBar';
import { CompletionProgressPanel } from '@/components/enterprise/admission/CompletionProgressPanel';
import { PassthroughConfirmDialog } from '@/components/enterprise/admission/PassthroughConfirmDialog';
import { RejectionDialog } from '@/components/enterprise/admission/RejectionDialog';
import { SpecialApprovalDialog } from '@/components/enterprise/admission/SpecialApprovalDialog';
import { BatchListPanel } from '@/components/enterprise/batch/BatchListPanel';
import { CreateBatchWizard } from '@/components/enterprise/batch/CreateBatchWizard';
import { HotelAdmission, AdmissionStats, CompletionTask } from '@/types/admission';
import { ProjectBatch } from '@/types/batch';
import { toast } from 'sonner';

// Mock data
const mockHotels: HotelAdmission[] = [
  {
    id: '1',
    hotelName: '北京国贸大酒店',
    hotelGroup: '万豪集团',
    city: '北京',
    district: '朝阳区',
    starRating: 5,
    roomCount: 320,
    status: 'passed',
    signingEntity: '北京万豪酒店管理有限公司',
    signingEntityConfirmed: true,
    contactName: '张经理',
    contactPhone: '138****1234',
    lastYearCooperated: true,
    lastYearNights: 1200,
    createdAt: '2025-01-15',
    updatedAt: '2025-01-20',
  },
  {
    id: '2',
    hotelName: '上海浦东丽思卡尔顿',
    hotelGroup: '万豪集团',
    city: '上海',
    district: '浦东新区',
    starRating: 5,
    roomCount: 285,
    status: 'risk',
    riskTags: ['去年投诉2次', '价格偏高'],
    signingEntity: '上海丽思卡尔顿酒店有限公司',
    signingEntityConfirmed: true,
    contactName: '李总监',
    contactPhone: '139****5678',
    lastYearCooperated: true,
    lastYearNights: 890,
    createdAt: '2025-01-15',
    updatedAt: '2025-01-18',
  },
  {
    id: '3',
    hotelName: '深圳福田希尔顿',
    hotelGroup: '希尔顿集团',
    city: '深圳',
    district: '福田区',
    starRating: 5,
    roomCount: 250,
    status: 'blocked',
    blockReason: '黑名单酒店',
    signingEntity: '深圳希尔顿酒店管理有限公司',
    signingEntityConfirmed: true,
    contactName: '王经理',
    contactPhone: '137****9012',
    lastYearCooperated: false,
    createdAt: '2025-01-15',
    updatedAt: '2025-01-15',
  },
  {
    id: '4',
    hotelName: '广州天河万怡酒店',
    hotelGroup: '万豪集团',
    city: '广州',
    district: '天河区',
    starRating: 4,
    roomCount: 180,
    status: 'pending',
    pendingItems: ['签署主体', '联系人'],
    signingEntityConfirmed: false,
    lastYearCooperated: true,
    lastYearNights: 450,
    completionStatus: 'in-progress',
    completionDeadline: '2025-02-10',
    completionProgress: 30,
    createdAt: '2025-01-15',
    updatedAt: '2025-01-19',
  },
  {
    id: '5',
    hotelName: '成都太古里博舍酒店',
    city: '成都',
    district: '锦江区',
    starRating: 5,
    roomCount: 142,
    status: 'passed',
    signingEntity: '成都博舍酒店有限公司',
    signingEntityConfirmed: true,
    contactName: '陈经理',
    contactPhone: '135****3456',
    lastYearCooperated: false,
    createdAt: '2025-01-15',
    updatedAt: '2025-01-17',
  },
  {
    id: '6',
    hotelName: '杭州西湖国宾馆',
    city: '杭州',
    district: '西湖区',
    starRating: 5,
    roomCount: 200,
    status: 'risk',
    riskTags: ['LRA未承诺'],
    signingEntity: '杭州西湖国宾馆有限公司',
    signingEntityConfirmed: true,
    contactName: '周总监',
    contactPhone: '136****7890',
    lastYearCooperated: true,
    lastYearNights: 780,
    createdAt: '2025-01-15',
    updatedAt: '2025-01-16',
  },
  {
    id: '7',
    hotelName: '武汉光谷皇冠假日',
    hotelGroup: 'IHG集团',
    city: '武汉',
    district: '洪山区',
    starRating: 4,
    roomCount: 220,
    status: 'pending',
    pendingItems: ['营业执照'],
    signingEntity: '武汉皇冠假日酒店有限公司',
    signingEntityConfirmed: true,
    contactName: '刘经理',
    contactPhone: '134****2345',
    lastYearCooperated: false,
    completionStatus: 'submitted',
    completionDeadline: '2025-02-08',
    completionProgress: 80,
    createdAt: '2025-01-15',
    updatedAt: '2025-01-20',
  },
  {
    id: '8',
    hotelName: '南京金陵饭店',
    city: '南京',
    district: '鼓楼区',
    starRating: 5,
    roomCount: 300,
    status: 'rejected',
    rejectionReason: '酒店拒绝参与',
    rejectionNote: '今年不参与企业协议',
    signingEntity: '南京金陵饭店股份有限公司',
    signingEntityConfirmed: true,
    contactName: '吴经理',
    contactPhone: '133****6789',
    lastYearCooperated: true,
    lastYearNights: 560,
    createdAt: '2025-01-15',
    updatedAt: '2025-01-18',
  },
];

const mockCompletionTasks: CompletionTask[] = [
  {
    id: 't1',
    hotelId: '4',
    hotelName: '广州天河万怡酒店',
    taskType: 'signing_entity',
    status: 'in-progress',
    assignee: '差旅公司A',
    deadline: '2025-02-10',
    remainingHours: 72,
  },
  {
    id: 't2',
    hotelId: '4',
    hotelName: '广州天河万怡酒店',
    taskType: 'contact_info',
    status: 'waiting',
    assignee: '差旅公司A',
    deadline: '2025-02-10',
    remainingHours: 72,
  },
  {
    id: 't3',
    hotelId: '7',
    hotelName: '武汉光谷皇冠假日',
    taskType: 'license',
    status: 'submitted',
    assignee: '差旅公司B',
    deadline: '2025-02-08',
    remainingHours: 24,
    submittedAt: '2025-02-06',
  },
];

const projectInfo = {
  id: 'PRJ-2026-001',
  name: '2026年度酒店协议新签项目',
  type: 'new' as const,
  year: 2026,
  status: 'admission',
  owner: '张三',
  createdAt: '2025-01-15',
  deadline: '2025-12-31',
};

const mockBatches: ProjectBatch[] = [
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
  
  const [hotels, setHotels] = useState<HotelAdmission[]>(mockHotels);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [passthroughDialogOpen, setPassthroughDialogOpen] = useState(false);
  const [rejectionDialogOpen, setRejectionDialogOpen] = useState(false);
  const [approvalDialogOpen, setApprovalDialogOpen] = useState(false);
  const [createBatchOpen, setCreateBatchOpen] = useState(false);
  const [batches, setBatches] = useState<ProjectBatch[]>(mockBatches);

  const stats: AdmissionStats = useMemo(() => ({
    total: hotels.length,
    passed: hotels.filter(h => h.status === 'passed').length,
    risk: hotels.filter(h => h.status === 'risk').length,
    blocked: hotels.filter(h => h.status === 'blocked').length,
    pending: hotels.filter(h => h.status === 'pending').length,
    rejected: hotels.filter(h => h.status === 'rejected').length,
    candidate: hotels.filter(h => h.status === 'passed' && h.signingEntityConfirmed).length,
  }), [hotels]);

  const filteredHotels = useMemo(() => {
    let result = hotels;
    
    if (statusFilter) {
      if (statusFilter === 'candidate') {
        result = result.filter(h => h.status === 'passed' && h.signingEntityConfirmed);
      } else {
        result = result.filter(h => h.status === statusFilter);
      }
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(h => 
        h.hotelName.toLowerCase().includes(query) ||
        h.city.toLowerCase().includes(query) ||
        h.hotelGroup?.toLowerCase().includes(query)
      );
    }
    
    return result;
  }, [hotels, statusFilter, searchQuery]);

  const selectedHotels = useMemo(() => 
    hotels.filter(h => selectedIds.includes(h.id)), 
    [hotels, selectedIds]
  );

  const selectedStatuses = useMemo(() => 
    [...new Set(selectedHotels.map(h => h.status))],
    [selectedHotels]
  );

  const handlePassthrough = () => {
    setPassthroughDialogOpen(true);
  };

  const handleConfirmPassthrough = () => {
    setHotels(prev => prev.map(h => 
      selectedIds.includes(h.id) ? { ...h, status: 'passed' as const, riskTags: [...(h.riskTags || []), '风险放行'] } : h
    ));
    setSelectedIds([]);
    setPassthroughDialogOpen(false);
    toast.success(`已放行 ${selectedIds.length} 家酒店`);
  };

  const handleRemove = () => {
    setRejectionDialogOpen(true);
  };

  const handleConfirmRemove = (reason: string, note: string) => {
    setHotels(prev => prev.map(h => 
      selectedIds.includes(h.id) ? { 
        ...h, 
        status: 'rejected' as const, 
        rejectionReason: reason,
        rejectionNote: note 
      } : h
    ));
    setSelectedIds([]);
    toast.success(`已剔除 ${selectedIds.length} 家酒店`);
  };

  const handleRequestApproval = () => {
    setApprovalDialogOpen(true);
  };

  const handleConfirmApproval = (reason: string) => {
    toast.success(`已提交 ${selectedIds.length} 家酒店的特批申请`);
    setSelectedIds([]);
  };

  const handleUrgeTask = (taskId: string) => {
    toast.success('已发送催办通知');
  };

  const handleEscalateTask = (taskId: string) => {
    toast.success('已升级为人工介入');
  };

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
                  <Badge variant="secondary">准入判定中</Badge>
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
            <div className="flex items-center gap-2">
              <Button variant="outline" className="gap-1">
                <RefreshCw className="w-4 h-4" />
                重新判定
              </Button>
              <Button className="gap-1">
                <CheckCircle2 className="w-4 h-4" />
                完成准入
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <AdmissionStatsCards 
            stats={stats} 
            activeFilter={statusFilter}
            onFilterChange={setStatusFilter}
          />

          <div className="grid grid-cols-12 gap-6">
            {/* Main Content */}
            <div className="col-span-9 space-y-4">
              <Tabs defaultValue="admission" className="space-y-4">
                <div className="flex items-center justify-between">
                  <TabsList>
                    <TabsTrigger value="admission">准入判定</TabsTrigger>
                    <TabsTrigger value="batches">批次管理</TabsTrigger>
                    <TabsTrigger value="timeline">处理时间线</TabsTrigger>
                  </TabsList>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input 
                        placeholder="搜索酒店名称、城市..." 
                        className="pl-9 w-64"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <Button variant="outline" size="icon">
                      <Filter className="w-4 h-4" />
                    </Button>
                    <Button onClick={() => setCreateBatchOpen(true)} className="gap-1">
                      <Plus className="w-4 h-4" />
                      新建批次
                    </Button>
                  </div>
                </div>

                <TabsContent value="admission">
                  <HotelAdmissionTable 
                    hotels={filteredHotels}
                    selectedIds={selectedIds}
                    onSelectionChange={setSelectedIds}
                    onViewDetail={(hotel) => toast.info(`查看 ${hotel.hotelName} 详情`)}
                  />
                </TabsContent>

                <TabsContent value="batches">
                  <BatchListPanel 
                    batches={batches}
                    onViewBatch={(batch) => toast.info(`查看批次 ${batch.name}`)}
                    onCreateBatch={() => setCreateBatchOpen(true)}
                  />
                </TabsContent>

                <TabsContent value="timeline">
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-muted-foreground text-center py-8">
                        时间线视图开发中...
                      </p>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="col-span-3 space-y-4">
              <CompletionProgressPanel 
                tasks={mockCompletionTasks}
                onUrge={handleUrgeTask}
                onEscalate={handleEscalateTask}
              />
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">操作说明</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5" />
                    <div>
                      <p className="font-medium">通过</p>
                      <p className="text-muted-foreground text-xs">直接进入候选清单</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5" />
                    <div>
                      <p className="font-medium">风险</p>
                      <p className="text-muted-foreground text-xs">可入候选但标红提示</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5" />
                    <div>
                      <p className="font-medium">拦截</p>
                      <p className="text-muted-foreground text-xs">需决策放行/剔除/特批</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5" />
                    <div>
                      <p className="font-medium">待补齐</p>
                      <p className="text-muted-foreground text-xs">自动进入补齐流程</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Batch Action Bar */}
        <BatchActionBar 
          selectedCount={selectedIds.length}
          selectedStatuses={selectedStatuses}
          onClear={() => setSelectedIds([])}
          onPassthrough={handlePassthrough}
          onRemove={handleRemove}
          onRequestApproval={handleRequestApproval}
        />

        {/* Dialogs */}
        <PassthroughConfirmDialog 
          open={passthroughDialogOpen}
          onOpenChange={setPassthroughDialogOpen}
          hotels={selectedHotels.filter(h => h.status === 'blocked' || h.status === 'risk')}
          onConfirm={handleConfirmPassthrough}
        />
        
        <RejectionDialog 
          open={rejectionDialogOpen}
          onOpenChange={setRejectionDialogOpen}
          hotels={selectedHotels}
          onConfirm={handleConfirmRemove}
        />
        
        <SpecialApprovalDialog 
          open={approvalDialogOpen}
          onOpenChange={setApprovalDialogOpen}
          hotels={selectedHotels.filter(h => h.status === 'blocked' || h.status === 'risk')}
          onConfirm={handleConfirmApproval}
        />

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
