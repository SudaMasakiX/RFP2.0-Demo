import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  ArrowLeft,
  CheckCheck,
  Building2,
  Bell,
  Eye,
  CheckCircle2,
  Clock,
  AlertCircle,
  BellRing,
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

type SubmitStatus = 'submitted' | 'not-submitted' | 'urged';
type ReviewStatus = 'pending' | 'approved' | 'rejected';

interface BranchReview {
  id: string;
  branchName: string;
  city: string;
  roomType: string;
  price: string;
  submitStatus: SubmitStatus;
  submitTime: string;
  reviewStatus: ReviewStatus;
}

const MOCK_DATA: BranchReview[] = [
  { id: '1', branchName: '华住·上海南京西路店', city: '上海', roomType: '标准大床房', price: '428', submitStatus: 'submitted', submitTime: '2026-02-28 14:30', reviewStatus: 'approved' },
  { id: '2', branchName: '华住·上海虹桥店', city: '上海', roomType: '标准大床房', price: '398', submitStatus: 'submitted', submitTime: '2026-02-28 15:10', reviewStatus: 'approved' },
  { id: '3', branchName: '华住·上海浦东陆家嘴店', city: '上海', roomType: '商务大床房', price: '468', submitStatus: 'submitted', submitTime: '2026-02-27 09:20', reviewStatus: 'approved' },
  { id: '4', branchName: '华住·北京国贸店', city: '北京', roomType: '标准大床房', price: '458', submitStatus: 'submitted', submitTime: '2026-03-01 10:05', reviewStatus: 'pending' },
  { id: '5', branchName: '华住·北京中关村店', city: '北京', roomType: '标准双床房', price: '388', submitStatus: 'submitted', submitTime: '2026-03-01 11:30', reviewStatus: 'pending' },
  { id: '6', branchName: '华住·北京望京店', city: '北京', roomType: '商务大床房', price: '458', submitStatus: 'submitted', submitTime: '2026-02-28 16:45', reviewStatus: 'approved' },
  { id: '7', branchName: '华住·广州天河店', city: '广州', roomType: '标准大床房', price: '', submitStatus: 'not-submitted', submitTime: '-', reviewStatus: 'pending' },
  { id: '8', branchName: '华住·广州珠江新城店', city: '广州', roomType: '商务双床房', price: '', submitStatus: 'urged', submitTime: '-', reviewStatus: 'pending' },
  { id: '9', branchName: '华住·深圳南山店', city: '深圳', roomType: '标准大床房', price: '388', submitStatus: 'submitted', submitTime: '2026-02-27 14:00', reviewStatus: 'approved' },
  { id: '10', branchName: '华住·深圳福田CBD店', city: '深圳', roomType: '商务大床房', price: '478', submitStatus: 'submitted', submitTime: '2026-03-01 09:15', reviewStatus: 'pending' },
  { id: '11', branchName: '华住·杭州西湖店', city: '杭州', roomType: '标准大床房', price: '368', submitStatus: 'submitted', submitTime: '2026-02-26 10:30', reviewStatus: 'approved' },
  { id: '12', branchName: '华住·杭州未来科技城店', city: '杭州', roomType: '标准双床房', price: '', submitStatus: 'not-submitted', submitTime: '-', reviewStatus: 'pending' },
  { id: '13', branchName: '华住·成都春熙路店', city: '成都', roomType: '标准大床房', price: '338', submitStatus: 'submitted', submitTime: '2026-02-28 08:50', reviewStatus: 'approved' },
  { id: '14', branchName: '华住·成都高新区店', city: '成都', roomType: '商务大床房', price: '378', submitStatus: 'submitted', submitTime: '2026-03-01 13:20', reviewStatus: 'pending' },
  { id: '15', branchName: '华住·南京新街口店', city: '南京', roomType: '标准大床房', price: '358', submitStatus: 'submitted', submitTime: '2026-02-27 11:15', reviewStatus: 'approved' },
  { id: '16', branchName: '华住·南京河西店', city: '南京', roomType: '商务双床房', price: '', submitStatus: 'urged', submitTime: '-', reviewStatus: 'pending' },
  { id: '17', branchName: '华住·武汉光谷店', city: '武汉', roomType: '标准大床房', price: '328', submitStatus: 'submitted', submitTime: '2026-02-28 17:00', reviewStatus: 'approved' },
  { id: '18', branchName: '华住·武汉江汉路店', city: '武汉', roomType: '标准双床房', price: '318', submitStatus: 'submitted', submitTime: '2026-02-28 17:30', reviewStatus: 'approved' },
  { id: '19', branchName: '华住·西安钟楼店', city: '西安', roomType: '标准大床房', price: '298', submitStatus: 'submitted', submitTime: '2026-03-01 08:00', reviewStatus: 'pending' },
  { id: '20', branchName: '华住·重庆解放碑店', city: '重庆', roomType: '商务大床房', price: '348', submitStatus: 'submitted', submitTime: '2026-02-27 16:00', reviewStatus: 'approved' },
  { id: '21', branchName: '华住·苏州工业园区店', city: '苏州', roomType: '标准大床房', price: '338', submitStatus: 'submitted', submitTime: '2026-02-28 10:00', reviewStatus: 'approved' },
  { id: '22', branchName: '华住·天津南京路店', city: '天津', roomType: '标准大床房', price: '308', submitStatus: 'submitted', submitTime: '2026-02-28 11:20', reviewStatus: 'approved' },
  { id: '23', branchName: '华住·长沙五一广场店', city: '长沙', roomType: '标准大床房', price: '318', submitStatus: 'submitted', submitTime: '2026-02-28 12:00', reviewStatus: 'approved' },
  { id: '24', branchName: '华住·郑州二七广场店', city: '郑州', roomType: '标准双床房', price: '288', submitStatus: 'submitted', submitTime: '2026-02-28 13:00', reviewStatus: 'approved' },
  { id: '25', branchName: '华住·厦门中山路店', city: '厦门', roomType: '商务大床房', price: '398', submitStatus: 'submitted', submitTime: '2026-02-27 15:30', reviewStatus: 'approved' },
  { id: '26', branchName: '华住·青岛市南店', city: '青岛', roomType: '标准大床房', price: '328', submitStatus: 'submitted', submitTime: '2026-02-28 09:00', reviewStatus: 'approved' },
  { id: '27', branchName: '华住·大连星海广场店', city: '大连', roomType: '标准大床房', price: '308', submitStatus: 'submitted', submitTime: '2026-02-28 14:00', reviewStatus: 'approved' },
  { id: '28', branchName: '华住·昆明金马碧鸡坊店', city: '昆明', roomType: '标准大床房', price: '288', submitStatus: 'submitted', submitTime: '2026-02-27 13:30', reviewStatus: 'approved' },
  { id: '29', branchName: '华住·合肥政务区店', city: '合肥', roomType: '标准双床房', price: '', submitStatus: 'not-submitted', submitTime: '-', reviewStatus: 'pending' },
  { id: '30', branchName: '华住·济南泉城路店', city: '济南', roomType: '标准大床房', price: '298', submitStatus: 'submitted', submitTime: '2026-02-28 15:30', reviewStatus: 'approved' },
  { id: '31', branchName: '华住·福州五四路店', city: '福州', roomType: '商务大床房', price: '348', submitStatus: 'submitted', submitTime: '2026-02-28 16:00', reviewStatus: 'approved' },
  { id: '32', branchName: '华住·石家庄中山路店', city: '石家庄', roomType: '标准大床房', price: '', submitStatus: 'not-submitted', submitTime: '-', reviewStatus: 'pending' },
];

const submitStatusConfig: Record<SubmitStatus, { label: string; className: string; icon: React.ReactNode }> = {
  submitted: {
    label: '已提交',
    className: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    icon: <Clock className="w-3 h-3" />,
  },
  'not-submitted': {
    label: '未提交',
    className: 'bg-muted text-muted-foreground border-border',
    icon: <AlertCircle className="w-3 h-3" />,
  },
  urged: {
    label: '已催办',
    className: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300 border-orange-200 dark:border-orange-800',
    icon: <BellRing className="w-3 h-3" />,
  },
};

const reviewStatusConfig: Record<ReviewStatus, { label: string; className: string; icon: React.ReactNode }> = {
  pending: {
    label: '待审核',
    className: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    icon: <Clock className="w-3 h-3" />,
  },
  approved: {
    label: '审核通过',
    className: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    icon: <CheckCircle2 className="w-3 h-3" />,
  },
  rejected: {
    label: '已驳回',
    className: 'bg-destructive/10 text-destructive border-destructive/20',
    icon: <AlertCircle className="w-3 h-3" />,
  },
};

export default function GroupQuoteReview() {
  const navigate = useNavigate();
  const [data, setData] = useState(MOCK_DATA);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const totalCount = data.length;
  const submittedCount = data.filter((d) => d.submitStatus === 'submitted').length;
  const pendingReviewCount = data.filter((d) => d.submitStatus === 'submitted' && d.reviewStatus === 'pending').length;
  const notSubmittedCount = data.filter((d) => d.submitStatus === 'not-submitted' || d.submitStatus === 'urged').length;

  const pendingRows = data.filter((d) => d.submitStatus === 'submitted' && d.reviewStatus === 'pending');

  const allSelected = selectedIds.size === data.length && data.length > 0;

  const handleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? new Set(data.map((d) => d.id)) : new Set());
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    const next = new Set(selectedIds);
    if (checked) next.add(id); else next.delete(id);
    setSelectedIds(next);
  };

  const handleBatchApprove = () => {
    setData((prev) =>
      prev.map((d) =>
        d.submitStatus === 'submitted' && d.reviewStatus === 'pending'
          ? { ...d, reviewStatus: 'approved' as ReviewStatus }
          : d
      )
    );
    toast({
      title: '一键审核完成',
      description: `已通过 ${pendingReviewCount} 家门店的报价审核`,
    });
  };

  const handleUrge = (id: string) => {
    setData((prev) =>
      prev.map((d) => (d.id === id ? { ...d, submitStatus: 'urged' as SubmitStatus } : d))
    );
    toast({ title: '催办已发送', description: '已向该门店发送催办通知' });
  };

  const handleApproveRow = (id: string) => {
    setData((prev) =>
      prev.map((d) => (d.id === id ? { ...d, reviewStatus: 'approved' as ReviewStatus } : d))
    );
    toast({ title: '审核通过' });
  };

  return (
    <AppLayout>
      <div className="space-y-4 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/bidding')} className="shrink-0">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold">华住集团 — 门店报价审核看板</h1>
              <p className="text-sm text-muted-foreground mt-0.5">**企业 2026年度Q1协议 · 集团总部审核</p>
            </div>
          </div>
          <Button onClick={handleBatchApprove} disabled={pendingReviewCount === 0} className="gap-1.5">
            <CheckCheck className="w-4 h-4" />
            一键审核通过 ({pendingReviewCount})
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-3">
          <Card className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">{totalCount}</div>
              <div className="text-xs text-muted-foreground">总门店数</div>
            </div>
          </Card>
          <Card className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <div className="text-2xl font-bold">{submittedCount}</div>
              <div className="text-xs text-muted-foreground">已提交</div>
            </div>
          </Card>
          <Card className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold">{pendingReviewCount}</div>
              <div className="text-xs text-muted-foreground">待审核</div>
            </div>
          </Card>
          <Card className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-muted-foreground" />
            </div>
            <div>
              <div className="text-2xl font-bold">{notSubmittedCount}</div>
              <div className="text-xs text-muted-foreground">未提交</div>
            </div>
          </Card>
        </div>

        {/* Table */}
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-12">
                  <Checkbox checked={allSelected} onCheckedChange={handleSelectAll} aria-label="全选" />
                </TableHead>
                <TableHead className="w-8">#</TableHead>
                <TableHead>门店名称</TableHead>
                <TableHead className="w-20">城市</TableHead>
                <TableHead className="w-24">房型</TableHead>
                <TableHead className="w-24">协议价</TableHead>
                <TableHead className="w-28">提交状态</TableHead>
                <TableHead className="w-40">提交时间</TableHead>
                <TableHead className="w-28">审核状态</TableHead>
                <TableHead className="w-28 text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((row, idx) => {
                const sc = submitStatusConfig[row.submitStatus];
                const rc = reviewStatusConfig[row.reviewStatus];
                const canUrge = row.submitStatus === 'not-submitted';
                const canApprove = row.submitStatus === 'submitted' && row.reviewStatus === 'pending';
                return (
                  <TableRow key={row.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedIds.has(row.id)}
                        onCheckedChange={(c) => handleSelectRow(row.id, !!c)}
                      />
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{idx + 1}</TableCell>
                    <TableCell className="font-medium text-sm">{row.branchName}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs font-normal">{row.city}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{row.roomType}</TableCell>
                    <TableCell className="text-sm font-medium">
                      {row.price ? `¥${row.price}` : <span className="text-muted-foreground">-</span>}
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${sc.className}`}>
                        {sc.icon}
                        {sc.label}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{row.submitTime}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${rc.className}`}>
                        {rc.icon}
                        {rc.label}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {canUrge && (
                          <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 text-orange-600" onClick={() => handleUrge(row.id)}>
                            <Bell className="w-3 h-3" />
                            催办
                          </Button>
                        )}
                        {canApprove && (
                          <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 text-emerald-600" onClick={() => handleApproveRow(row.id)}>
                            <CheckCircle2 className="w-3 h-3" />
                            通过
                          </Button>
                        )}
                        {row.submitStatus === 'submitted' && (
                          <Button variant="ghost" size="sm" className="h-7 text-xs gap-1">
                            <Eye className="w-3 h-3" />
                            查看
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      </div>
    </AppLayout>
  );
}
