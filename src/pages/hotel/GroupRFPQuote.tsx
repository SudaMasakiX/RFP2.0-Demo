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
  ArrowLeft,
  Send,
  Building2,
  Calendar,
  Clock,
  Copy,
  Layers,
  Filter,
  FileSpreadsheet,
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { HotelBranchGroup } from '@/components/hotel/group-rfp/HotelBranchGroup';
import { MOCK_HOTELS } from '@/components/hotel/group-rfp/mockData';
import { LanyonImportDialog } from '@/components/hotel/group-rfp/LanyonImportDialog';
import {
  HotelBranch,
  RoomTypeEntry,
  BREAKFAST_OPTIONS,
  LRA_OPTIONS,
  CANCEL_POLICY_OPTIONS,
  PRICE_TYPE_OPTIONS,
  SERVICE_PROMISE_OPTIONS,
} from '@/components/hotel/group-rfp/types';

export default function GroupRFPQuote() {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState<HotelBranch[]>(MOCK_HOTELS);
  const [selectedHotelIds, setSelectedHotelIds] = useState<Set<string>>(new Set());
  const [batchPrice, setBatchPrice] = useState('');
  const [batchBreakfast, setBatchBreakfast] = useState('');
  const [batchLra, setBatchLra] = useState('');
  const [batchCancel, setBatchCancel] = useState('');
  const [batchBlackout, setBatchBlackout] = useState('');
  const [batchPriceType, setBatchPriceType] = useState('');
  const [batchPromises, setBatchPromises] = useState<string[]>([]);
  const [importOpen, setImportOpen] = useState(false);
  const [cityFilter, setCityFilter] = useState('all');

  const allRooms = hotels.flatMap((h) => h.roomTypes);
  const filledRooms = allRooms.filter((r) => r.priceType === 'discount' ? !!r.discountRate : !!r.agreementPrice);
  const totalRoomCount = allRooms.length;
  const filledRoomCount = filledRooms.length;
  const progress = Math.round((filledRoomCount / totalRoomCount) * 100);

  const cities = [...new Set(hotels.map((h) => h.city))];
  const filteredHotels =
    cityFilter === 'all'
      ? hotels
      : hotels.filter((h) => h.city === cityFilter);

  const allSelected =
    filteredHotels.length > 0 &&
    filteredHotels.every((h) => selectedHotelIds.has(h.id));

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedHotelIds(new Set(filteredHotels.map((h) => h.id)));
    } else {
      setSelectedHotelIds(new Set());
    }
  };

  const handleSelectHotel = (id: string, checked: boolean) => {
    const next = new Set(selectedHotelIds);
    if (checked) next.add(id);
    else next.delete(id);
    setSelectedHotelIds(next);
  };

  const handleUpdateRoom = (
    hotelId: string,
    roomId: string,
    updates: Partial<RoomTypeEntry>
  ) => {
    setHotels((prev) =>
      prev.map((h) =>
        h.id === hotelId
          ? {
              ...h,
              roomTypes: h.roomTypes.map((r) =>
                r.id === roomId ? { ...r, ...updates } : r
              ),
            }
          : h
      )
    );
  };

  const handleBatchFill = () => {
    if (selectedHotelIds.size === 0) {
      toast({ title: '请先选择酒店', variant: 'destructive' });
      return;
    }
    setHotels((prev) =>
      prev.map((h) => {
        if (!selectedHotelIds.has(h.id)) return h;
        return {
          ...h,
            roomTypes: h.roomTypes.map((r) => {
              const pt = (batchPriceType as any) || r.priceType;
              return {
                ...r,
                agreementPrice: batchPrice || r.agreementPrice,
                breakfast: (batchBreakfast as any) || r.breakfast,
                lra: (batchLra as any) || r.lra,
                cancelPolicy: (batchCancel as any) || r.cancelPolicy,
                priceType: pt,
                blackoutDates: batchBlackout || r.blackoutDates,
                servicePromises: batchPromises.length > 0 ? batchPromises : r.servicePromises,
                filled: pt === 'discount' ? !!(batchPrice || r.discountRate) : !!(batchPrice || r.agreementPrice),
              };
            }),
        };
      })
    );
    const roomCount = hotels
      .filter((h) => selectedHotelIds.has(h.id))
      .reduce((sum, h) => sum + h.roomTypes.length, 0);
    toast({
      title: `已批量更新 ${selectedHotelIds.size} 家酒店 (${roomCount} 个房型)`,
    });
    setBatchPrice('');
    setBatchBreakfast('');
    setBatchLra('');
    setBatchCancel('');
    setBatchPriceType('');
    setBatchBlackout('');
    setBatchPromises([]);
  };

  const handleSubmit = () => {
    const unfilledRooms = allRooms.filter((r) => r.priceType === 'discount' ? !r.discountRate : !r.agreementPrice);
    if (unfilledRooms.length > 0) {
      toast({
        title: `还有 ${unfilledRooms.length} 个房型未填写价格`,
        description: '请确认是否仅提交已填写的房型报价',
        variant: 'destructive',
      });
      return;
    }
    toast({
      title: '批量报价提交成功',
      description: `已提交 ${hotels.length} 家酒店 ${totalRoomCount} 个房型的协议报价`,
    });
    navigate('/bidding');
  };

  return (
    <>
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
              <h1 className="text-xl font-bold">
                首旅如家集团 — **企业协议报价
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                集团批量门店RFP报价填报 · 按酒店分组管理房型报价
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => setImportOpen(true)} className="gap-1.5">
              <FileSpreadsheet className="w-4 h-4" />
              导入 Lanyon 报价
            </Button>
            <Button onClick={handleSubmit} className="gap-1.5">
              <Send className="w-4 h-4" />
              批量提交
            </Button>
          </div>
        </div>

        <div className="flex gap-4" style={{ height: 'calc(100vh - 140px)' }}>
          {/* Left: Project Info Panel */}
          <div className="w-72 shrink-0 space-y-4 overflow-y-auto pr-1">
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
                  <Badge variant="outline" className="text-xs mt-1">
                    已脱敏
                  </Badge>
                </div>
                <div>
                  <div className="text-muted-foreground text-xs">项目批次</div>
                  <div className="font-medium mt-0.5">2026年度Q1协议签约</div>
                </div>
                <div>
                  <div className="text-muted-foreground text-xs">协议类型</div>
                  <Badge variant="secondary" className="text-xs mt-1">
                    新签RFP
                  </Badge>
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
                  <span className="font-semibold text-destructive">
                    2026-03-15
                  </span>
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
                    {filledRoomCount}/{totalRoomCount} 房型
                  </span>
                  <span className="font-semibold text-primary">{progress}%</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  {hotels.length} 家酒店
                </div>
              </div>
              <Separator />
              <div className="space-y-2 text-sm">
                <div className="text-muted-foreground text-xs">涉及城市</div>
                <div className="flex flex-wrap gap-1">
                  {cities.map((city) => (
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
                勾选酒店后，统一设置所有房型的报价参数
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
                <label className="text-xs text-muted-foreground">价格类型</label>
                <Select value={batchPriceType} onValueChange={setBatchPriceType}>
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder="固定价/折扣价" />
                  </SelectTrigger>
                  <SelectContent>
                    {PRICE_TYPE_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
              <div className="space-y-2">
                <label className="text-xs text-muted-foreground">价格类型</label>
                <Select value={batchLra} onValueChange={setBatchLra}>
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder="LRA / NLRA" />
                  </SelectTrigger>
                  <SelectContent>
                    {LRA_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-muted-foreground">取消政策</label>
                <Select value={batchCancel} onValueChange={setBatchCancel}>
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder="选择取消政策" />
                  </SelectTrigger>
                  <SelectContent>
                    {CANCEL_POLICY_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-muted-foreground">不适用日期</label>
                <Input
                  placeholder="如: 春节/国庆/展会期"
                  value={batchBlackout}
                  onChange={(e) => setBatchBlackout(e.target.value)}
                  className="h-9"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-muted-foreground">服务承诺</label>
                <div className="flex flex-wrap gap-1.5">
                  {SERVICE_PROMISE_OPTIONS.map((opt) => {
                    const active = batchPromises.includes(opt.value);
                    return (
                      <Badge
                        key={opt.value}
                        variant={active ? 'default' : 'outline'}
                        className={`cursor-pointer text-xs transition-colors ${
                          active ? '' : 'opacity-50 hover:opacity-100'
                        }`}
                        onClick={() =>
                          setBatchPromises((prev) =>
                            prev.includes(opt.value)
                              ? prev.filter((v) => v !== opt.value)
                              : [...prev, opt.value]
                          )
                        }
                      >
                        {opt.label}
                      </Badge>
                    );
                  })}
                </div>
              </div>
              <Button
                onClick={handleBatchFill}
                disabled={selectedHotelIds.size === 0}
                className="w-full gap-1.5"
                size="sm"
              >
                <Copy className="w-3.5 h-3.5" />
                应用到选中 ({selectedHotelIds.size}) 家酒店
              </Button>
            </Card>
          </div>

          {/* Right: Hotel Groups */}
          <div className="flex-1 min-w-0 overflow-y-auto space-y-3">
            {/* Toolbar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={allSelected}
                  onCheckedChange={handleSelectAll}
                  aria-label="全选"
                />
                <span className="text-sm text-muted-foreground">全选</span>
                <Separator orientation="vertical" className="h-4 mx-1" />
                <Filter className="w-3.5 h-3.5 text-muted-foreground" />
                <Select value={cityFilter} onValueChange={setCityFilter}>
                  <SelectTrigger className="h-8 w-28 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部城市</SelectItem>
                    {cities.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <span className="text-xs text-muted-foreground">
                共 {filteredHotels.length} 家酒店 · 点击展开填报房型
              </span>
            </div>

            {/* Hotel Groups */}
            <div className="space-y-2">
              {filteredHotels.map((hotel) => (
                <HotelBranchGroup
                  key={hotel.id}
                  hotel={hotel}
                  selected={selectedHotelIds.has(hotel.id)}
                  onSelectHotel={(checked) =>
                    handleSelectHotel(hotel.id, !!checked)
                  }
                  onUpdateRoom={(roomId, updates) =>
                    handleUpdateRoom(hotel.id, roomId, updates)
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>

    <LanyonImportDialog
      open={importOpen}
      onOpenChange={setImportOpen}
      existingHotels={hotels}
      onImport={setHotels}
    />
    </>
  );
}
