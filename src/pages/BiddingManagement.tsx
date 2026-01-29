import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Search, Filter, LayoutGrid, List } from 'lucide-react';
import { RFPCard } from '@/components/bidding/RFPCard';
import { RenewalCard } from '@/components/bidding/RenewalCard';
import { OnboardingCard } from '@/components/bidding/OnboardingCard';
import { RFPQuoteModal } from '@/components/bidding/RFPQuoteModal';
import { RenewalModal } from '@/components/bidding/RenewalModal';
import { OnboardingModal } from '@/components/bidding/OnboardingModal';
import { BiddingTaskTable } from '@/components/bidding/BiddingTaskTable';
import type { BiddingTask, RFPTask, RenewalTask, OnboardingTask } from '@/types/bidding';

// Mock data with all three task types
const mockTasks: BiddingTask[] = [
  {
    id: '1',
    type: 'rfp',
    enterpriseName: '华为技术有限公司',
    projectName: '华为2026新签项目',
    distance: '1.2km',
    isNearby: true,
    isHighValue: true,
    potentialNights: 1200,
    deadline: '2026-02-05',
    daysLeft: 7,
    status: 'pending',
    quoteStatus: 'pending',
  },
  {
    id: '2',
    type: 'renewal',
    enterpriseName: '字节跳动科技',
    projectName: '字节2026协议续约',
    distance: '2.8km',
    isNearby: true,
    isHighValue: false,
    deadline: '2026-02-10',
    daysLeft: 12,
    status: 'pending',
    lastYearPrice: 480,
    suggestedPrice: 500,
    priceChange: 4.2,
    lastYearNights: 320,
  },
  {
    id: '3',
    type: 'onboarding',
    enterpriseName: '腾讯科技',
    projectName: '腾讯深圳托管上架',
    distance: '4.5km',
    isNearby: false,
    isHighValue: false,
    deadline: '2026-02-03',
    daysLeft: 5,
    status: 'pending',
    roomTypesCount: 3,
    autoEffectHours: 23,
    tmcName: '差旅壹号',
  },
  {
    id: '4',
    type: 'rfp',
    enterpriseName: '美团点评',
    projectName: '美团2026差旅项目',
    distance: '3.2km',
    isNearby: false,
    isHighValue: true,
    potentialNights: 780,
    deadline: '2026-02-08',
    daysLeft: 10,
    status: 'processing',
    quoteStatus: 'quoting',
    lastUpdate: '草稿已保存，继续填写报价',
  },
  {
    id: '5',
    type: 'renewal',
    enterpriseName: '阿里巴巴集团',
    projectName: '阿里杭州协议续约',
    distance: '0.8km',
    isNearby: true,
    isHighValue: true,
    deadline: '2026-02-15',
    daysLeft: 17,
    status: 'pending',
    lastYearPrice: 520,
    suggestedPrice: 500,
    priceChange: -3.8,
    lastYearNights: 890,
    lastUpdate: '价格下调，建议尽快确认',
  },
  {
    id: '6',
    type: 'onboarding',
    enterpriseName: '京东集团',
    projectName: '京东北京托管上架',
    distance: '2.1km',
    isNearby: true,
    isHighValue: false,
    deadline: '2026-02-04',
    daysLeft: 6,
    status: 'pending',
    roomTypesCount: 2,
    autoEffectHours: 48,
    tmcName: '差旅壹号',
  },
  {
    id: '7',
    type: 'rfp',
    enterpriseName: '小米科技',
    projectName: '小米2026新签项目',
    distance: '5.2km',
    isNearby: false,
    isHighValue: false,
    potentialNights: 450,
    deadline: '2026-02-20',
    daysLeft: 22,
    status: 'completed',
    quoteStatus: 'quoted',
    lastUpdate: '已报价，等待企业评审',
  },
];

export default function BiddingManagement() {
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');
  const [selectedRFP, setSelectedRFP] = useState<RFPTask | null>(null);
  const [selectedRenewal, setSelectedRenewal] = useState<RenewalTask | null>(null);
  const [renewalMode, setRenewalMode] = useState<'confirm' | 'adjust'>('confirm');
  const [selectedOnboarding, setSelectedOnboarding] = useState<OnboardingTask | null>(null);
  const [rfpModalOpen, setRfpModalOpen] = useState(false);
  const [renewalModalOpen, setRenewalModalOpen] = useState(false);
  const [onboardingModalOpen, setOnboardingModalOpen] = useState(false);

  const handleRFPQuote = (task: RFPTask) => {
    setSelectedRFP(task);
    setRfpModalOpen(true);
  };

  const handleRenewalConfirm = (task: RenewalTask) => {
    setSelectedRenewal(task);
    setRenewalMode('confirm');
    setRenewalModalOpen(true);
  };

  const handleRenewalAdjust = (task: RenewalTask) => {
    setSelectedRenewal(task);
    setRenewalMode('adjust');
    setRenewalModalOpen(true);
  };

  const handleOnboardingConfirm = (task: OnboardingTask) => {
    setSelectedOnboarding(task);
    setOnboardingModalOpen(true);
  };

  const renderTaskCard = (task: BiddingTask) => {
    switch (task.type) {
      case 'rfp':
        return (
          <RFPCard
            key={task.id}
            task={task}
            onQuote={() => handleRFPQuote(task)}
            onViewDetails={() => {}}
          />
        );
      case 'renewal':
        return (
          <RenewalCard
            key={task.id}
            task={task}
            onConfirmRenewal={() => handleRenewalConfirm(task)}
            onRequestPriceChange={() => handleRenewalAdjust(task)}
          />
        );
      case 'onboarding':
        return (
          <OnboardingCard
            key={task.id}
            task={task}
            onConfirm={() => handleOnboardingConfirm(task)}
          />
        );
    }
  };

  const pendingTasks = mockTasks.filter(t => t.status === 'pending');
  const processingTasks = mockTasks.filter(t => t.status === 'processing');
  const completedTasks = mockTasks.filter(t => t.status === 'completed');

  const rfpCount = mockTasks.filter(t => t.type === 'rfp').length;
  const renewalCount = mockTasks.filter(t => t.type === 'renewal').length;
  const onboardingCount = mockTasks.filter(t => t.type === 'onboarding').length;

  return (
    <>
      <AppLayout>
        <div className="space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">报价管理</h1>
              <p className="text-muted-foreground text-sm mt-1">
                管理新签招标、协议续约与托管上架任务
              </p>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-4 gap-4">
            <div className="stat-card">
              <div className="text-sm text-muted-foreground">待处理任务</div>
              <div className="text-2xl font-bold mt-1">{pendingTasks.length}</div>
              <div className="text-xs text-warning mt-1">
                {pendingTasks.filter(t => t.daysLeft <= 7).length}个即将截止
              </div>
            </div>
            <div className="stat-card border-l-4 border-l-success">
              <div className="text-sm text-muted-foreground">新签招标</div>
              <div className="text-2xl font-bold mt-1">{rfpCount}</div>
            </div>
            <div className="stat-card border-l-4 border-l-info">
              <div className="text-sm text-muted-foreground">协议续约</div>
              <div className="text-2xl font-bold mt-1">{renewalCount}</div>
            </div>
            <div className="stat-card border-l-4 border-l-warning">
              <div className="text-sm text-muted-foreground">托管上架</div>
              <div className="text-2xl font-bold mt-1">{onboardingCount}</div>
            </div>
          </div>

          {/* Filters */}
          <div className="section-card">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="relative flex-1 min-w-[240px] max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="搜索项目、企业名称..."
                  className="pl-9"
                />
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-1.5 bg-muted/60 text-foreground border-border hover:bg-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  新签招标
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5 bg-muted/60 text-foreground border-border hover:bg-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  协议续约
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5 bg-muted/60 text-foreground border-border hover:bg-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                  托管上架
                </Button>
              </div>
              <Button variant="outline" size="icon">
                <Filter className="w-4 h-4" />
              </Button>
              <div className="flex items-center border rounded-md overflow-hidden">
                <Button
                  variant={viewMode === 'card' ? 'secondary' : 'ghost'}
                  size="icon"
                  className="rounded-none h-9 w-9"
                  onClick={() => setViewMode('card')}
                >
                  <LayoutGrid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                  size="icon"
                  className="rounded-none h-9 w-9"
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Task Tabs */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList>
              <TabsTrigger value="all">全部 ({mockTasks.length})</TabsTrigger>
              <TabsTrigger value="pending">待处理 ({pendingTasks.length})</TabsTrigger>
              <TabsTrigger value="processing">处理中 ({processingTasks.length})</TabsTrigger>
              <TabsTrigger value="completed">已完成 ({completedTasks.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-4">
              {viewMode === 'card' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mockTasks.map(renderTaskCard)}
                </div>
              ) : (
                <BiddingTaskTable
                  tasks={mockTasks}
                  onRFPQuote={handleRFPQuote}
                  onRenewalConfirm={handleRenewalConfirm}
                  onRenewalAdjust={handleRenewalAdjust}
                  onOnboardingConfirm={handleOnboardingConfirm}
                />
              )}
            </TabsContent>

            <TabsContent value="pending" className="mt-4">
              {viewMode === 'card' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {pendingTasks.map(renderTaskCard)}
                </div>
              ) : (
                <BiddingTaskTable
                  tasks={pendingTasks}
                  onRFPQuote={handleRFPQuote}
                  onRenewalConfirm={handleRenewalConfirm}
                  onRenewalAdjust={handleRenewalAdjust}
                  onOnboardingConfirm={handleOnboardingConfirm}
                />
              )}
            </TabsContent>

            <TabsContent value="processing" className="mt-4">
              {viewMode === 'card' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {processingTasks.map(renderTaskCard)}
                </div>
              ) : (
                <BiddingTaskTable
                  tasks={processingTasks}
                  onRFPQuote={handleRFPQuote}
                  onRenewalConfirm={handleRenewalConfirm}
                  onRenewalAdjust={handleRenewalAdjust}
                  onOnboardingConfirm={handleOnboardingConfirm}
                />
              )}
            </TabsContent>

            <TabsContent value="completed" className="mt-4">
              {viewMode === 'card' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {completedTasks.map(renderTaskCard)}
                </div>
              ) : (
                <BiddingTaskTable
                  tasks={completedTasks}
                  onRFPQuote={handleRFPQuote}
                  onRenewalConfirm={handleRenewalConfirm}
                  onRenewalAdjust={handleRenewalAdjust}
                  onOnboardingConfirm={handleOnboardingConfirm}
                />
              )}
            </TabsContent>
          </Tabs>
        </div>
      </AppLayout>

      <RoleSwitcher />

      {/* Modals */}
      <RFPQuoteModal
        open={rfpModalOpen}
        onOpenChange={setRfpModalOpen}
        task={selectedRFP}
      />
      <RenewalModal
        open={renewalModalOpen}
        onOpenChange={setRenewalModalOpen}
        task={selectedRenewal}
        mode={renewalMode}
      />
      <OnboardingModal
        open={onboardingModalOpen}
        onOpenChange={setOnboardingModalOpen}
        task={selectedOnboarding}
      />
    </>
  );
}
