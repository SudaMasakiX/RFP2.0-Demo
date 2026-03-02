import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft,
  Search, 
  Filter, 
  RefreshCw,
  Upload,
  Zap,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Users
} from 'lucide-react';
import { ProjectBatch } from '@/types/batch';
import { HotelAdmission, AdmissionStats, CompletionTask } from '@/types/admission';
import { AdmissionStatsCards } from '@/components/enterprise/admission/AdmissionStatsCards';
import { HotelAdmissionTable } from '@/components/enterprise/admission/HotelAdmissionTable';
import { BatchActionBar } from '@/components/enterprise/admission/BatchActionBar';
import { CompletionProgressPanel } from '@/components/enterprise/admission/CompletionProgressPanel';
import { PassthroughConfirmDialog } from '@/components/enterprise/admission/PassthroughConfirmDialog';
import { RejectionDialog } from '@/components/enterprise/admission/RejectionDialog';
import { SpecialApprovalDialog } from '@/components/enterprise/admission/SpecialApprovalDialog';
import { HotelMapView } from '@/components/shared/HotelMapView';
import { ViewModeToggle, type ViewMode } from '@/components/shared/ViewModeToggle';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface BatchDetailPanelProps {
  batch: ProjectBatch;
  onBack: () => void;
}

// Mock data for batch hotels
const mockBatchHotels: HotelAdmission[] = [
  {
    id: '1',
    hotelName: '北京国贸大酒店',
    hotelGroup: '万豪集团',
    city: '北京',
    district: '朝阳区',
    starRating: 5,
    roomCount: 320,
    latitude: 39.9087,
    longitude: 116.4605,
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
    latitude: 31.2361,
    longitude: 121.5070,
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
    latitude: 22.5350,
    longitude: 114.0555,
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
    latitude: 23.1291,
    longitude: 113.2644,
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
];




const statusConfig: Record<string, { label: string; className: string }> = {
  draft: { label: '草稿', className: 'bg-gray-100 text-gray-600' },
  'pending-validation': { label: '待校验', className: 'bg-blue-100 text-blue-700' },
  validated: { label: '已校验', className: 'bg-emerald-100 text-emerald-700' },
  'in-progress': { label: '进行中', className: 'bg-amber-100 text-amber-700' },
  completed: { label: '已完成', className: 'bg-emerald-100 text-emerald-700' },
  cancelled: { label: '已取消', className: 'bg-gray-100 text-gray-600' },
};

export function BatchDetailPanel({ batch, onBack }: BatchDetailPanelProps) {
  const [hotels, setHotels] = useState<HotelAdmission[]>(mockBatchHotels);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [passthroughDialogOpen, setPassthroughDialogOpen] = useState(false);
  const [rejectionDialogOpen, setRejectionDialogOpen] = useState(false);
  const [approvalDialogOpen, setApprovalDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('list');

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

  const progress = batch.status === 'completed' ? 100 : 
                  batch.status === 'in-progress' ? 60 : 
                  batch.status === 'validated' ? 30 : 10;

  return (
    <div className="space-y-6">
      {/* Batch Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-3">
          <div className={cn(
            'w-10 h-10 rounded-lg flex items-center justify-center',
            batch.type === 'renewal' ? 'bg-blue-100' : 'bg-amber-100'
          )}>
            {batch.type === 'renewal' ? (
              <RefreshCw className="w-5 h-5 text-blue-600" />
            ) : (
              <Upload className="w-5 h-5 text-amber-600" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold">{batch.name}</h2>
              <Badge className={cn('text-xs', statusConfig[batch.status].className)}>
                {statusConfig[batch.status].label}
              </Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-0.5">
              <span>批次号: {batch.batchNumber}</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                创建于 {batch.createdAt}
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                {batch.managerName || '未分配负责人'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Batch Progress Overview */}
      <Card>
        <CardContent className="pt-4">
          <div className="grid grid-cols-5 gap-4">
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <p className="text-2xl font-bold">{batch.hotelCount}</p>
              <p className="text-xs text-muted-foreground">总酒店</p>
            </div>
            <div className="text-center p-3 bg-amber-50 rounded-lg">
              <p className="text-2xl font-bold text-amber-600 flex items-center justify-center gap-1">
                <Zap className="w-5 h-5" />
                {batch.quickTrackCount}
              </p>
              <p className="text-xs text-muted-foreground">快速通道</p>
            </div>
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <p className="text-2xl font-bold">{batch.standardTrackCount}</p>
              <p className="text-xs text-muted-foreground">标准通道</p>
            </div>
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">清单版本</p>
              <Badge variant="outline">{batch.listVersion}</Badge>
            </div>
            <div className="p-3">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-muted-foreground">批次进度</span>
                <span className="font-medium">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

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
                <TabsTrigger value="milestones">里程碑</TabsTrigger>
                <TabsTrigger value="timeline">处理时间线</TabsTrigger>
              </TabsList>
              <div className="flex items-center gap-2">
                <ViewModeToggle mode={viewMode} onModeChange={setViewMode} />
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
              </div>
            </div>

            <TabsContent value="admission">
              {viewMode === 'list' ? (
                <HotelAdmissionTable 
                  hotels={filteredHotels}
                  selectedIds={selectedIds}
                  onSelectionChange={setSelectedIds}
                  onViewDetail={(hotel) => toast.info(`查看 ${hotel.hotelName} 详情`)}
                />
              ) : (
                <HotelMapView
                  hotels={filteredHotels}
                  selectedHotelId={selectedIds[0] || null}
                  onSelectHotel={(hotel) => toast.info(`查看 ${hotel.hotelName} 详情`)}
                />
              )}
            </TabsContent>

            <TabsContent value="milestones">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {batch.milestones.map((milestone, index) => (
                      <div 
                        key={milestone.id}
                        className="flex items-center gap-4 p-4 border rounded-lg"
                      >
                        <div className={cn(
                          'w-8 h-8 rounded-full flex items-center justify-center',
                          milestone.status === 'completed' && 'bg-emerald-100',
                          milestone.status === 'in-progress' && 'bg-amber-100',
                          milestone.status === 'pending' && 'bg-muted',
                          milestone.status === 'overdue' && 'bg-red-100'
                        )}>
                          {milestone.status === 'completed' ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          ) : milestone.status === 'overdue' ? (
                            <AlertTriangle className="w-4 h-4 text-red-600" />
                          ) : (
                            <Clock className={cn(
                              'w-4 h-4',
                              milestone.status === 'in-progress' ? 'text-amber-600' : 'text-muted-foreground'
                            )} />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{milestone.name}</p>
                          <p className="text-xs text-muted-foreground">截止日期: {milestone.deadline}</p>
                        </div>
                        <Badge 
                          variant="outline"
                          className={cn(
                            milestone.status === 'overdue' && 'text-red-600 border-red-200',
                            milestone.status === 'completed' && 'text-emerald-600 border-emerald-200'
                          )}
                        >
                          {milestone.status === 'completed' ? '已完成' :
                           milestone.status === 'in-progress' ? '进行中' :
                           milestone.status === 'overdue' ? '已超期' : '待开始'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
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
                  <p className="text-muted-foreground text-xs">直接入候选清单</p>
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
    </div>
  );
}
