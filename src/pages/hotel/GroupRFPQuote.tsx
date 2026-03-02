import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
  Send,
  Building2,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Copy,
  Layers,
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';

interface BranchRow {
  id: string;
  city: string;
  branchName: string;
  roomType: string;
  price: string;
  breakfast: 'none' | 'single' | 'double';
  filled: boolean;
}

const BREAKFAST_OPTIONS = [
  { value: 'none', label: '无早' },
  { value: 'single', label: '单早' },
  { value: 'double', label: '双早' },
];

const MOCK_BRANCHES: BranchRow[] = [
  { id: '1', city: '上海', branchName: '华住·上海南京西路店', roomType: '标准大床房', price: '428', breakfast: 'single', filled: true },
  { id: '2', city: '上海', branchName: '华住·上海虹桥店', roomType: '标准大床房', price: '398', breakfast: 'single', filled: true },
  { id: '3', city: '上海', branchName: '华住·上海浦东陆家嘴店', roomType: '商务大床房', price: '468', breakfast: 'double', filled: true },
  { id: '4', city: '北京', branchName: '华住·北京国贸店', roomType: '标准大床房', price: '', breakfast: 'none', filled: false },
  { id: '5', city: '北京', branchName: '华住·北京中关村店', roomType: '标准双床房', price: '', breakfast: 'none', filled: false },
  { id: '6', city: '北京', branchName: '华住·北京望京店', roomType: '商务大床房', price: '458', breakfast: 'double', filled: true },
  { id: '7', city: '广州', branchName: '华住·广州天河店', roomType: '标准大床房', price: '', breakfast: 'none', filled: false },
  { id: '8', city: '广州', branchName: '华住·广州珠江新城店', roomType: '商务双床房', price: '', breakfast: 'none', filled: false },
  { id: '9', city: '深圳', branchName: '华住·深圳南山店', roomType: '标准大床房', price: '388', breakfast: 'single', filled: true },
  { id: '10', city: '深圳', branchName: '华住·深圳福田CBD店', roomType: '商务大床房', price: '', breakfast: 'none', filled: false },
  { id: '11', city: '杭州', branchName: '华住·杭州西湖店', roomType: '标准大床房', price: '368', breakfast: 'single', filled: true },
  { id: '12', city: '杭州', branchName: '华住·杭州未来科技城店', roomType: '标准双床房', price: '', breakfast: 'none', filled: false },
  { id: '13', city: '成都', branchName: '华住·成都春熙路店', roomType: '标准大床房', price: '338', breakfast: 'none', filled: true },
  { id: '14', city: '成都', branchName: '华住·成都高新区店', roomType: '商务大床房', price: '', breakfast: 'none', filled: false },
  { id: '15', city: '南京', branchName: '华住·南京新街口店', roomType: '标准大床房', price: '358', breakfast: 'single', filled: true },
];

export default function GroupRFPQuote() {
  const navigate = useNavigate();
  const [branches, setBranches] = useState<BranchRow[]>(MOCK_BRANCHES);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [batchPrice, setBatchPrice] = useState('');
  const [batchBreakfast, setBatchBreakfast] = useState<string>('');

  const filledCount = branches.filter((b) => b.filled || b.price).length;
  const totalCount = branches.length;
  const progress = Math.round((filledCount / totalCount) * 100);

  const allSelected = selectedIds.size === totalCount;
  const someSelected = selectedIds.size > 0;

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(branches.map((b) => b.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    const next = new Set(selectedIds);
    if (checked) next.add(id);
    else next.delete(id);
    setSelectedIds(next);
  };

  const handlePriceChange = (id: string, value: string) => {
    setBranches((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, price: value, filled: !!value } : b
      )
    );
  };

  const handleBreakfastChange = (id: string, value: string) => {
    setBranches((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, breakfast: value as BranchRow['breakfast'] } : b
      )
    );
  };

  const handleBatchFill = () => {
    if (selectedIds.size === 0) {
      toast({ title: '请先选择门店', variant: 'destructive' });
      return;
    }
    setBranches((prev) =>
      prev.map((b) => {
        if (!selectedIds.has(b.id)) return b;
        return {
          ...b,
          price: batchPrice || b.price,
          breakfast: (batchBreakfast as BranchRow['breakfast']) || b.breakfast,
          filled: !!(batchPrice || b.price),
        };
      })
    );
    toast({
      title: `已批量填写 ${selectedIds.size} 家门店`,
      description: batchPrice ? `协议价: ¥${batchPrice}` : '已更新早餐政策',
    });
    setBatchPrice('');
    setBatchBreakfast('');
  };

  const handleSubmit = () => {
    const unfilled = branches.filter((b) => !b.price);
    if (unfilled.length > 0) {
      toast({
        title: `还有 ${unfilled.length} 家门店未填写价格`,
        description: '请确认是否仅提交已填写的门店报价',
        variant: 'destructive',
      });
      return;
    }
    toast({
      title: '批量报价提交成功',
      description: `已提交 ${totalCount} 家门店的协议报价`,
    });
    navigate('/bidding');
  };

  return (
    <AppLayout>
      <div className="space-y-4 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/bidding')}
              className="shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold">华住集团 — **企业协议报价</h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                集团批量门店RFP报价填报
              </p>
            </div>
          </div>
          <Button onClick={handleSubmit} className="gap-1.5">
            <Send className="w-4 h-4" />
            批量提交
          </Button>
        </div>

        <div className="flex gap-4">
          {/* Left: Project Info Panel */}
          <div className="w-72 shrink-0 space-y-4">
            <Card className="p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-primary" />
                <span className="font-semibold text-sm">项目信息</span>
              </div>
              <Separator />
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-muted-foreground text-xs">企业名称</div>
                  <div className="font-medium mt-0.5">**科技有限公司</div>
                  <Badge variant="outline" className="text-xs mt-1">已脱敏</Badge>
                </div>
                <div>
                  <div className="text-muted-foreground text-xs">项目批次</div>
                  <div className="font-medium mt-0.5">2026年度Q1协议签约</div>
                </div>
                <div>
                  <div className="text-muted-foreground text-xs">协议类型</div>
                  <Badge variant="secondary" className="text-xs mt-1">新签RFP</Badge>
                </div>
              </div>
              <Separator />
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="text-xs">截止时间</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-destructive" />
                  <span className="font-semibold text-destructive">2026-03-15</span>
                </div>
                <Badge variant="destructive" className="text-xs">
                  剩余 13 天
                </Badge>
              </div>
              <Separator />
              <div className="space-y-2 text-sm">
                <div className="text-muted-foreground text-xs">填报进度</div>
                <Progress value={progress} className="h-2" />
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    {filledCount}/{totalCount} 家门店
                  </span>
                  <span className="font-semibold text-primary">{progress}%</span>
                </div>
              </div>
              <Separator />
              <div className="space-y-2 text-sm">
                <div className="text-muted-foreground text-xs">涉及城市</div>
                <div className="flex flex-wrap gap-1">
                  {[...new Set(branches.map((b) => b.city))].map((city) => (
                    <Badge key={city} variant="outline" className="text-xs">
                      {city}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>

            {/* Batch Fill Card */}
            <Card className="p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-primary" />
                <span className="font-semibold text-sm">批量填写</span>
              </div>
              <p className="text-xs text-muted-foreground">
                勾选门店后，统一设置价格和早餐政策
              </p>
              <Separator />
              <div className="space-y-2">
                <label className="text-xs text-muted-foreground">统一协议价</label>
                <Input
                  placeholder="输入价格"
                  value={batchPrice}
                  onChange={(e) => setBatchPrice(e.target.value)}
                  className="h-9"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-muted-foreground">统一早餐</label>
                <Select value={batchBreakfast} onValueChange={setBatchBreakfast}>
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder="选择早餐政策" />
                  </SelectTrigger>
                  <SelectContent>
                    {BREAKFAST_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={handleBatchFill}
                disabled={selectedIds.size === 0}
                className="w-full gap-1.5"
                size="sm"
              >
                <Copy className="w-3.5 h-3.5" />
                应用到选中 ({selectedIds.size}) 家
              </Button>
            </Card>
          </div>

          {/* Right: Table */}
          <div className="flex-1 min-w-0">
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="w-12">
                      <Checkbox
                        checked={allSelected}
                        onCheckedChange={handleSelectAll}
                        aria-label="全选"
                      />
                    </TableHead>
                    <TableHead className="w-16">状态</TableHead>
                    <TableHead className="w-20">城市</TableHead>
                    <TableHead>门店名称</TableHead>
                    <TableHead className="w-28">房型</TableHead>
                    <TableHead className="w-32">协议价 (¥)</TableHead>
                    <TableHead className="w-28">早餐</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {branches.map((row) => {
                    const isFilled = !!row.price;
                    return (
                      <TableRow
                        key={row.id}
                        className={
                          isFilled
                            ? 'bg-emerald-50/50 dark:bg-emerald-950/10'
                            : 'bg-muted/20'
                        }
                      >
                        <TableCell>
                          <Checkbox
                            checked={selectedIds.has(row.id)}
                            onCheckedChange={(checked) =>
                              handleSelectRow(row.id, !!checked)
                            }
                          />
                        </TableCell>
                        <TableCell>
                          {isFilled ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          ) : (
                            <AlertCircle className="w-4 h-4 text-muted-foreground/50" />
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs font-normal">
                            {row.city}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium text-sm">
                          {row.branchName}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {row.roomType}
                        </TableCell>
                        <TableCell>
                          <Input
                            value={row.price}
                            onChange={(e) =>
                              handlePriceChange(row.id, e.target.value)
                            }
                            placeholder="待填写"
                            className={`h-8 w-28 text-sm ${
                              isFilled
                                ? 'border-emerald-300 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/20'
                                : 'border-dashed'
                            }`}
                          />
                        </TableCell>
                        <TableCell>
                          <Select
                            value={row.breakfast}
                            onValueChange={(v) =>
                              handleBreakfastChange(row.id, v)
                            }
                          >
                            <SelectTrigger className="h-8 w-24 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {BREAKFAST_OPTIONS.map((opt) => (
                                <SelectItem key={opt.value} value={opt.value}>
                                  {opt.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
