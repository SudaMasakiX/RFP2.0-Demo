import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogFooter,
  DialogDescription
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft, 
  ArrowRight, 
  RefreshCw, 
  Upload, 
  Zap,
  Calendar,
  Users,
  Clock,
  CheckCircle2,
  Building2,
  FileText,
  AlertTriangle
} from 'lucide-react';
import { BatchType, RenewalStrategy, ExpiringHotel, ManagedHotel, ManagedImportFile, CleaningResult } from '@/types/batch';
import { BatchTypeCard } from './BatchTypeCard';
import { RenewalStrategyForm } from './RenewalStrategyForm';
import { ExpiringHotelList } from './ExpiringHotelList';
import { ManagedImportPanel } from './ManagedImportPanel';
import { toast } from 'sonner';

interface CreateBatchWizardProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  projectType: 'new' | 'renewal' | 'managed';
}

// Mock data
const mockExpiringHotels: ExpiringHotel[] = [
  {
    id: '1',
    hotelName: '北京国贸大酒店',
    hotelGroup: '万豪集团',
    city: '北京',
    expiryDate: '2025-03-31',
    daysToExpiry: 53,
    lastYearPrice: 850,
    lastYearNights: 1200,
    complianceScore: 95,
    isQuickRenewalCandidate: true,
    quickRenewalReason: '高合规+价格不变',
  },
  {
    id: '2',
    hotelName: '上海浦东丽思卡尔顿',
    hotelGroup: '万豪集团',
    city: '上海',
    expiryDate: '2025-03-15',
    daysToExpiry: 37,
    lastYearPrice: 1200,
    lastYearNights: 890,
    complianceScore: 88,
    isQuickRenewalCandidate: false,
  },
  {
    id: '3',
    hotelName: '深圳福田希尔顿',
    hotelGroup: '希尔顿集团',
    city: '深圳',
    expiryDate: '2025-02-28',
    daysToExpiry: 22,
    lastYearPrice: 680,
    lastYearNights: 450,
    complianceScore: 92,
    isQuickRenewalCandidate: true,
    quickRenewalReason: '高合规',
  },
  {
    id: '4',
    hotelName: '广州天河万怡酒店',
    hotelGroup: '万豪集团',
    city: '广州',
    expiryDate: '2025-04-30',
    daysToExpiry: 83,
    lastYearPrice: 520,
    lastYearNights: 320,
    complianceScore: 78,
    isQuickRenewalCandidate: false,
  },
];

const mockManagedHotels: ManagedHotel[] = [
  {
    id: '1',
    hotelName: '杭州西湖国宾馆',
    city: '杭州',
    roomTypes: 5,
    priceRange: '¥680-1200',
    signingEntity: '杭州西湖国宾馆有限公司',
    signingEntityConfirmed: true,
    hasOfflineContract: true,
    isQuickManagedCandidate: true,
    cleaningStatus: 'success',
  },
  {
    id: '2',
    hotelName: '成都太古里博舍',
    city: '成都',
    roomTypes: 4,
    priceRange: '¥880-1500',
    signingEntity: '成都博舍酒店有限公司',
    signingEntityConfirmed: true,
    hasOfflineContract: true,
    isQuickManagedCandidate: true,
    cleaningStatus: 'success',
  },
  {
    id: '3',
    hotelName: '南京金陵饭店',
    city: '南京',
    roomTypes: 6,
    priceRange: '¥550-980',
    signingEntityConfirmed: false,
    hasOfflineContract: false,
    isQuickManagedCandidate: false,
    cleaningStatus: 'pending',
  },
];

const mockImportFile: ManagedImportFile = {
  id: 'f1',
  fileName: '2026年度托管酒店清单_v1.xlsx',
  version: 'v1.0',
  uploadedAt: '2025-02-06 10:30',
  totalRows: 45,
  successCount: 38,
  failedCount: 5,
  conflictCount: 2,
};

const mockCleaningResults: CleaningResult[] = [
  {
    id: 'c1',
    hotelName: '武汉光谷皇冠假日',
    status: 'failed',
    failureType: '房型名称不规范',
    fieldDiff: [
      { field: '房型', original: '大床房A', expected: '豪华大床房' },
      { field: '价格', original: '520', expected: '数字格式' },
    ],
  },
  {
    id: 'c2',
    hotelName: '苏州金鸡湖凯悦',
    status: 'failed',
    failureType: '签署主体缺失',
  },
  {
    id: 'c3',
    hotelName: '杭州西湖国宾馆',
    status: 'success',
  },
];

export function CreateBatchWizard({ open, onOpenChange, projectId, projectType }: CreateBatchWizardProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [batchType, setBatchType] = useState<BatchType>(projectType === 'new' ? 'renewal' : projectType);
  const [batchName, setBatchName] = useState('');
  
  // Renewal state
  const [renewalStrategy, setRenewalStrategy] = useState<RenewalStrategy>({
    renegotiationThreshold: 10,
    allowedChanges: ['price_decrease', 'season_adjust'],
    autoApprovalRules: ['same_price', 'price_down', 'high_compliance'],
    autoApprovalFields: ['season_dates', 'blackout_dates'],
  });
  const [expiringHotels, setExpiringHotels] = useState(mockExpiringHotels);
  const [selectedHotelIds, setSelectedHotelIds] = useState<string[]>(mockExpiringHotels.map(h => h.id));
  
  // Managed state
  const [managedHotels, setManagedHotels] = useState(mockManagedHotels);
  const [importFile, setImportFile] = useState<ManagedImportFile | undefined>(mockImportFile);
  
  // Assignment
  const [managerId, setManagerId] = useState('');
  const [approverId, setApproverId] = useState('');

  const totalSteps = batchType === 'renewal' ? 5 : batchType === 'managed' ? 5 : 3;

  const handleToggleQuickTrack = (id: string, isQuick: boolean) => {
    if (batchType === 'renewal') {
      setExpiringHotels(prev => prev.map(h => 
        h.id === id ? { ...h, isQuickRenewalCandidate: isQuick } : h
      ));
    } else {
      setManagedHotels(prev => prev.map(h => 
        h.id === id ? { ...h, isQuickManagedCandidate: isQuick } : h
      ));
    }
  };

  const handleCreate = () => {
    toast.success('批次创建成功，已生成项目快照 #INIT');
    onOpenChange(false);
  };

  const getStepTitle = () => {
    if (batchType === 'renewal') {
      switch (step) {
        case 1: return '选择批次类型';
        case 2: return '设置续约策略';
        case 3: return '确认续约酒店';
        case 4: return '分配负责人';
        case 5: return '确认并创建';
        default: return '';
      }
    } else if (batchType === 'managed') {
      switch (step) {
        case 1: return '选择批次类型';
        case 2: return '导入上架数据';
        case 3: return '确认上架酒店';
        case 4: return '分配负责人';
        case 5: return '确认并创建';
        default: return '';
      }
    }
    return '';
  };

  const quickCount = batchType === 'renewal' 
    ? expiringHotels.filter(h => h.isQuickRenewalCandidate && selectedHotelIds.includes(h.id)).length
    : managedHotels.filter(h => h.isQuickManagedCandidate).length;

  const standardCount = batchType === 'renewal'
    ? selectedHotelIds.length - quickCount
    : managedHotels.length - quickCount;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {batchType === 'renewal' ? (
              <RefreshCw className="w-5 h-5 text-blue-500" />
            ) : (
              <Upload className="w-5 h-5 text-amber-500" />
            )}
            新建批次 - {getStepTitle()}
          </DialogTitle>
          <DialogDescription>
            步骤 {step} / {totalSteps}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          {/* Step 1: Select Batch Type */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>批次名称</Label>
                <Input 
                  placeholder="例如：2026年Q1续约批次"
                  value={batchName}
                  onChange={(e) => setBatchName(e.target.value)}
                />
              </div>
              <Separator />
              <div className="space-y-3">
                <Label>选择批次类型</Label>
                <div className="grid grid-cols-2 gap-4">
                  <BatchTypeCard
                    type="renewal"
                    selected={batchType === 'renewal'}
                    onSelect={() => setBatchType('renewal')}
                  />
                  <BatchTypeCard
                    type="managed"
                    selected={batchType === 'managed'}
                    onSelect={() => setBatchType('managed')}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Strategy / Import */}
          {step === 2 && batchType === 'renewal' && (
            <RenewalStrategyForm 
              strategy={renewalStrategy}
              onChange={setRenewalStrategy}
            />
          )}

          {step === 2 && batchType === 'managed' && (
            <ManagedImportPanel
              importFile={importFile}
              cleaningResults={mockCleaningResults}
              hotels={managedHotels}
              onUpload={() => setImportFile(mockImportFile)}
              onReimport={() => toast.info('重新导入')}
              onToggleQuickTrack={handleToggleQuickTrack}
            />
          )}

          {/* Step 3: Hotel List */}
          {step === 3 && batchType === 'renewal' && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-700">系统自动扫描到期酒店</p>
                    <p className="text-sm text-blue-600 mt-1">
                      已扫描到 {expiringHotels.length} 家即将到期的协议酒店，
                      其中 {expiringHotels.filter(h => h.isQuickRenewalCandidate).length} 家符合快速续签条件
                    </p>
                  </div>
                </div>
              </div>
              <ExpiringHotelList
                hotels={expiringHotels}
                selectedIds={selectedHotelIds}
                onSelectionChange={setSelectedHotelIds}
                onToggleQuickTrack={handleToggleQuickTrack}
              />
            </div>
          )}

          {step === 3 && batchType === 'managed' && (
            <ManagedImportPanel
              importFile={importFile}
              cleaningResults={mockCleaningResults}
              hotels={managedHotels}
              onUpload={() => {}}
              onReimport={() => {}}
              onToggleQuickTrack={handleToggleQuickTrack}
            />
          )}

          {/* Step 4: Assignment */}
          {step === 4 && (
            <div className="space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    分配项目负责人
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>项目负责人 <span className="text-destructive">*</span></Label>
                      <Input 
                        placeholder="选择负责人"
                        value={managerId}
                        onChange={(e) => setManagerId(e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground">
                        负责批次整体推进与问题处理
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Label>审批人</Label>
                      <Input 
                        placeholder="选择审批人"
                        value={approverId}
                        onChange={(e) => setApproverId(e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground">
                        负责审批超阈值变更与特批申请
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    系统生成关键里程碑
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {batchType === 'renewal' ? (
                      <>
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div>
                            <p className="font-medium">触达截止 SLA</p>
                            <p className="text-xs text-muted-foreground">酒店邀约发送完成</p>
                          </div>
                          <Badge variant="outline">2025-02-15</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div>
                            <p className="font-medium">变更提交 SLA</p>
                            <p className="text-xs text-muted-foreground">酒店提交续约变更</p>
                          </div>
                          <Badge variant="outline">2025-02-28</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div>
                            <p className="font-medium">锁定窗口</p>
                            <p className="text-xs text-muted-foreground">续约结果锁定</p>
                          </div>
                          <Badge variant="outline">2025-03-10</Badge>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div>
                            <p className="font-medium">资料补齐截止 SLA</p>
                            <p className="text-xs text-muted-foreground">缺失资料补全完成</p>
                          </div>
                          <Badge variant="outline">2025-02-20</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div>
                            <p className="font-medium">上架确认截止 SLA</p>
                            <p className="text-xs text-muted-foreground">酒店确认上架信息</p>
                          </div>
                          <Badge variant="outline">2025-03-01</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div>
                            <p className="font-medium">验收窗口</p>
                            <p className="text-xs text-muted-foreground">上架结果验收</p>
                          </div>
                          <Badge variant="outline">2025-03-15</Badge>
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 5: Confirmation */}
          {step === 5 && (
            <div className="space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">批次信息确认</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground">批次名称</p>
                      <p className="font-medium">{batchName || '未命名批次'}</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground">批次类型</p>
                      <p className="font-medium flex items-center gap-2">
                        {batchType === 'renewal' ? (
                          <>
                            <RefreshCw className="w-4 h-4 text-blue-500" />
                            续签批次
                          </>
                        ) : (
                          <>
                            <Upload className="w-4 h-4 text-amber-500" />
                            托管上架批次
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 border rounded-lg">
                      <Building2 className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-2xl font-bold">
                        {batchType === 'renewal' ? selectedHotelIds.length : managedHotels.length}
                      </p>
                      <p className="text-sm text-muted-foreground">总酒店数</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg bg-amber-50">
                      <Zap className="w-6 h-6 mx-auto mb-2 text-amber-500" />
                      <p className="text-2xl font-bold text-amber-600">{quickCount}</p>
                      <p className="text-sm text-muted-foreground">
                        快速{batchType === 'renewal' ? '续签' : '上架'}
                      </p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <FileText className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-2xl font-bold">{standardCount}</p>
                      <p className="text-sm text-muted-foreground">
                        标准{batchType === 'renewal' ? '续签' : '上架'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/50 bg-primary/5">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">确认创建后，系统将执行以下操作：</p>
                      <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                        <li>✓ 生成批次号与清单版本号</li>
                        <li>✓ 冻结当前酒店清单</li>
                        <li>✓ 区分标准/快速两个通道</li>
                        <li>✓ 发送至差旅公司端进行校验</li>
                        <li>✓ 生成项目快照 #INIT</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5" />
                  <div className="text-sm text-amber-700">
                    <p className="font-medium">注意</p>
                    <p>批次创建后，酒店清单将被冻结，如需修改需创建新版本</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <div className="flex items-center justify-between w-full">
            <Button 
              variant="outline"
              onClick={() => step > 1 ? setStep(step - 1) : onOpenChange(false)}
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              {step > 1 ? '上一步' : '取消'}
            </Button>
            
            {step < totalSteps ? (
              <Button onClick={() => setStep(step + 1)}>
                下一步
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button onClick={handleCreate}>
                <CheckCircle2 className="w-4 h-4 mr-1" />
                确认创建批次
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
