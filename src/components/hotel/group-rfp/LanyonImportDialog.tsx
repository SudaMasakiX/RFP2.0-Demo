import { useState, useRef } from 'react';
import * as XLSX from 'xlsx';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Upload,
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  X,
  Download,
  Sparkles,
  Brain,
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { HotelBranch, RoomTypeEntry, BreakfastType, LRAType, CancelPolicy, SeasonType, PriceType } from './types';

interface LanyonImportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  existingHotels: HotelBranch[];
  onImport: (hotels: HotelBranch[]) => void;
}

interface ParsedRow {
  hotelName: string;
  city: string;
  starLevel: string;
  roomType: string;
  rackPrice: number;
  priceType: string;
  agreementPrice: string;
  discountRate: string;
  breakfast: string;
  lra: string;
  cancelPolicy: string;
  season: string;
  blackoutDates: string;
  matched: boolean;
  matchedHotelId?: string;
  matchedRoomId?: string;
}

// Map Lanyon field values to our types
const mapBreakfast = (v: string): BreakfastType => {
  const lower = (v || '').toLowerCase().trim();
  if (lower.includes('双早') || lower.includes('double')) return 'double';
  if (lower.includes('单早') || lower.includes('single')) return 'single';
  return 'none';
};

const mapLra = (v: string): LRAType => {
  const lower = (v || '').toUpperCase().trim();
  if (lower.includes('NLRA')) return 'nlra';
  return 'lra';
};

const mapCancelPolicy = (v: string): CancelPolicy => {
  const lower = (v || '').trim();
  if (lower.includes('48')) return 'free_48h';
  if (lower.includes('不可') || lower.includes('non')) return 'non_refundable';
  if (lower.includes('弹性') || lower.includes('flex')) return 'flexible';
  return 'free_24h';
};

const mapSeason = (v: string): SeasonType => {
  const lower = (v || '').trim();
  if (lower.includes('旺') || lower.includes('peak')) return 'peak';
  if (lower.includes('淡') || lower.includes('low')) return 'low';
  return 'normal';
};

const mapPriceType = (v: string): PriceType => {
  const lower = (v || '').trim();
  if (lower.includes('折扣') || lower.includes('discount')) return 'discount';
  return 'fixed';
};

// Expected Lanyon column headers mapping
const COLUMN_MAP: Record<string, string> = {
  '酒店名称': 'hotelName',
  'Hotel Name': 'hotelName',
  'Property Name': 'hotelName',
  '城市': 'city',
  'City': 'city',
  '星级': 'starLevel',
  'Star Level': 'starLevel',
  'Category': 'starLevel',
  '房型': 'roomType',
  'Room Type': 'roomType',
  '门市价': 'rackPrice',
  'Rack Rate': 'rackPrice',
  '价格类型': 'priceType',
  'Price Type': 'priceType',
  '协议价': 'agreementPrice',
  'Negotiated Rate': 'agreementPrice',
  'Agreement Price': 'agreementPrice',
  '折扣率': 'discountRate',
  'Discount Rate': 'discountRate',
  'Discount': 'discountRate',
  '早餐': 'breakfast',
  'Breakfast': 'breakfast',
  'LRA': 'lra',
  '取消政策': 'cancelPolicy',
  'Cancellation Policy': 'cancelPolicy',
  'Cancel Policy': 'cancelPolicy',
  '季节': 'season',
  'Season': 'season',
  '不适用日期': 'blackoutDates',
  'Blackout Dates': 'blackoutDates',
};

export function LanyonImportDialog({
  open,
  onOpenChange,
  existingHotels,
  onImport,
}: LanyonImportDialogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [parsedRows, setParsedRows] = useState<ParsedRow[]>([]);
  const [fileName, setFileName] = useState('');
  const [parsing, setParsing] = useState(false);
  const [step, setStep] = useState<'upload' | 'analyzing' | 'preview'>('upload');
  const [aiProgress, setAiProgress] = useState(0);
  const [aiStage, setAiStage] = useState('');

  const matchedCount = parsedRows.filter((r) => r.matched).length;
  const unmatchedCount = parsedRows.filter((r) => !r.matched).length;

  // Generate realistic mock parsed rows from existing hotels (~90% matched)
  const generateMockParsedRows = (): ParsedRow[] => {
    const breakfastLabels = ['单早', '双早', '无早'];
    const lraLabels = ['LRA', 'NLRA'];
    const cancelLabels = ['24h免费取消', '48h免费取消', '弹性取消'];
    const seasonLabels = ['平季', '旺季', '淡季'];
    const priceTypes = ['固定价', '折扣价'];

    // Generate matched rows from existing hotels
    const matchedRows: ParsedRow[] = [];
    for (const hotel of existingHotels) {
      for (const room of hotel.roomTypes) {
        const pt = priceTypes[Math.random() > 0.6 ? 1 : 0];
        const rackPrice = room.rackPrice || (400 + Math.floor(Math.random() * 800));
        const agrPrice = pt === '固定价' ? String(Math.floor(rackPrice * (0.55 + Math.random() * 0.2))) : '';
        const disc = pt === '折扣价' ? String(Math.floor(65 + Math.random() * 20)) : '';
        matchedRows.push({
          hotelName: hotel.branchName,
          city: hotel.city,
          starLevel: hotel.starLevel,
          roomType: room.roomType,
          rackPrice,
          priceType: pt,
          agreementPrice: agrPrice,
          discountRate: disc,
          breakfast: breakfastLabels[Math.floor(Math.random() * 3)],
          lra: lraLabels[Math.floor(Math.random() * 2)],
          cancelPolicy: cancelLabels[Math.floor(Math.random() * 3)],
          season: seasonLabels[Math.floor(Math.random() * 3)],
          blackoutDates: Math.random() > 0.5 ? '春节/国庆' : '',
          matched: true,
          matchedHotelId: hotel.id,
          matchedRoomId: room.id,
        });
      }
    }

    // Add ~10% unmatched rows with realistic hotel names
    const unmatchedHotels = [
      { name: '北京朝阳大悦酒店', city: '北京', star: '高档', room: '豪华大床房', rack: 920 },
      { name: '上海徐汇万信酒店', city: '上海', star: '中档', room: '商务双床房', rack: 680 },
      { name: '广州珠江新城亚朵酒店', city: '广州', star: '高档', room: '标准大床房', rack: 750 },
    ];
    const unmatchedCount = Math.max(1, Math.ceil(matchedRows.length * 0.1));
    for (let i = 0; i < unmatchedCount && i < unmatchedHotels.length; i++) {
      const h = unmatchedHotels[i];
      const pt = priceTypes[Math.floor(Math.random() * 2)];
      matchedRows.push({
        hotelName: h.name,
        city: h.city,
        starLevel: h.star,
        roomType: h.room,
        rackPrice: h.rack,
        priceType: pt,
        agreementPrice: pt === '固定价' ? String(Math.floor(h.rack * 0.65)) : '',
        discountRate: pt === '折扣价' ? String(Math.floor(70 + Math.random() * 15)) : '',
        breakfast: breakfastLabels[Math.floor(Math.random() * 3)],
        lra: lraLabels[Math.floor(Math.random() * 2)],
        cancelPolicy: cancelLabels[Math.floor(Math.random() * 3)],
        season: seasonLabels[Math.floor(Math.random() * 3)],
        blackoutDates: '',
        matched: false,
      });
    }

    return matchedRows;
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setParsing(true);

    try {
      // Small delay to show upload progress
      await new Promise(r => setTimeout(r, 600));

      // Always generate mock data for demo purposes
      const parsed = generateMockParsedRows();

      setParsedRows(parsed);
      setParsing(false);

      // Start AI analysis animation
      setStep('analyzing');
      setAiProgress(0);
      setAiStage('识别文件格式与列结构...');
      
      const stages = [
        { progress: 15, label: '识别文件格式与列结构...' },
        { progress: 30, label: '智能匹配字段映射...' },
        { progress: 50, label: '解析报价数据与业务规则...' },
        { progress: 70, label: '匹配门店与房型信息...' },
        { progress: 85, label: '交叉验证价格合理性...' },
        { progress: 95, label: '生成分析报告...' },
        { progress: 100, label: '分析完成' },
      ];
      
      for (let i = 0; i < stages.length; i++) {
        await new Promise(r => setTimeout(r, 500 + Math.random() * 400));
        setAiProgress(stages[i].progress);
        setAiStage(stages[i].label);
      }
      await new Promise(r => setTimeout(r, 300));
      setStep('preview');
    } catch (err) {
      toast({ title: '文件解析失败', description: '请确认文件格式是否正确 (支持 .xlsx / .xls / .csv)', variant: 'destructive' });
      setParsing(false);
    }
  };

  const handleConfirmImport = () => {
    // Apply matched rows to existing hotels
    const updatedHotels = existingHotels.map((hotel) => {
      const hotelRows = parsedRows.filter((r) => r.matchedHotelId === hotel.id);
      if (hotelRows.length === 0) return hotel;

      return {
        ...hotel,
        roomTypes: hotel.roomTypes.map((room) => {
          const matchedRow = hotelRows.find((r) => r.matchedRoomId === room.id);
          if (!matchedRow) return room;

          const pt = mapPriceType(matchedRow.priceType);
          return {
            ...room,
            priceType: pt,
            agreementPrice: pt === 'fixed' ? matchedRow.agreementPrice || room.agreementPrice : room.agreementPrice,
            discountRate: pt === 'discount' ? matchedRow.discountRate || room.discountRate : room.discountRate,
            breakfast: mapBreakfast(matchedRow.breakfast),
            lra: mapLra(matchedRow.lra),
            cancelPolicy: mapCancelPolicy(matchedRow.cancelPolicy),
            season: mapSeason(matchedRow.season),
            blackoutDates: matchedRow.blackoutDates || room.blackoutDates,
            filled: pt === 'discount'
              ? !!(matchedRow.discountRate || room.discountRate)
              : !!(matchedRow.agreementPrice || room.agreementPrice),
          };
        }),
      };
    });

    onImport(updatedHotels);
    toast({
      title: '导入成功',
      description: `已匹配更新 ${matchedCount} 个房型报价，${unmatchedCount} 个未匹配`,
    });
    handleClose();
  };

  const handleClose = () => {
    setParsedRows([]);
    setFileName('');
    setStep('upload');
    onOpenChange(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDownloadTemplate = () => {
    const templateData = [
      {
        '酒店名称': '如家·上海南京西路店',
        '城市': '上海',
        '星级': '高档',
        '房型': '标准大床房',
        '门市价': 680,
        '价格类型': '固定价',
        '协议价': 428,
        '折扣率': '',
        '早餐': '单早',
        'LRA': 'LRA',
        '取消政策': '24h免费取消',
        '季节': '平季',
        '不适用日期': '春节/国庆',
      },
      {
        '酒店名称': '如家·上海虹桥店',
        '城市': '上海',
        '星级': '中档',
        '房型': '商务大床房',
        '门市价': 780,
        '价格类型': '折扣价',
        '协议价': '',
        '折扣率': '85',
        '早餐': '无早',
        'LRA': 'NLRA',
        '取消政策': '24h免费取消',
        '季节': '平季',
        '不适用日期': '',
      },
    ];
    const ws = XLSX.utils.json_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'RFP报价模板');
    XLSX.writeFile(wb, 'RFP报价导入模板.xlsx');
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-primary" />
            导入其他RFP系统报价文件
          </DialogTitle>
          <DialogDescription>
            上传其他RFP系统导出的报价文件 (.xlsx / .xls / .csv)，AI 将自动识别格式并匹配门店和房型
          </DialogDescription>
        </DialogHeader>

        {step === 'upload' && (
          <div className="flex-1 flex flex-col items-center justify-center py-12 gap-6">
            <div
              className="border-2 border-dashed rounded-xl p-12 text-center cursor-pointer hover:border-primary/50 hover:bg-muted/30 transition-colors w-full max-w-lg"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
              <p className="font-medium text-sm">点击上传或拖拽文件</p>
              <p className="text-xs text-muted-foreground mt-1">
                支持 .xlsx / .xls / .csv 格式
              </p>
              {parsing && (
                <div className="mt-4">
                  <Progress value={50} className="h-1.5" />
                  <p className="text-xs text-muted-foreground mt-2">正在解析文件...</p>
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              className="hidden"
              onChange={handleFileSelect}
            />
            <Button variant="outline" size="sm" className="gap-1.5" onClick={handleDownloadTemplate}>
              <Download className="w-3.5 h-3.5" />
              下载导入模板
            </Button>
          </div>
        )}

        {step === 'preview' && (
          <div className="flex-1 overflow-hidden flex flex-col gap-4">
            {/* File info + stats */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">{fileName}</span>
                <Badge variant="secondary" className="text-xs">{parsedRows.length} 行</Badge>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-xs text-emerald-600">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  匹配 {matchedCount}
                </span>
                <span className="flex items-center gap-1 text-xs text-amber-600">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  未匹配 {unmatchedCount}
                </span>
              </div>
            </div>
            <Separator />

            {/* Preview table */}
            <div className="flex-1 overflow-auto border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="w-8 text-xs whitespace-nowrap">#</TableHead>
                    <TableHead className="text-xs whitespace-nowrap">状态</TableHead>
                    <TableHead className="text-xs whitespace-nowrap min-w-[160px]">酒店名称</TableHead>
                    <TableHead className="text-xs whitespace-nowrap">城市</TableHead>
                    <TableHead className="text-xs whitespace-nowrap">房型</TableHead>
                    <TableHead className="text-xs whitespace-nowrap">价格类型</TableHead>
                    <TableHead className="text-xs whitespace-nowrap">协议价/折扣率</TableHead>
                    <TableHead className="text-xs whitespace-nowrap">早餐</TableHead>
                    <TableHead className="text-xs whitespace-nowrap">LRA</TableHead>
                    <TableHead className="text-xs whitespace-nowrap">取消政策</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {parsedRows.map((row, idx) => (
                    <TableRow
                      key={idx}
                      className={row.matched ? '' : 'bg-amber-50/50 dark:bg-amber-950/10'}
                    >
                      <TableCell className="text-xs text-muted-foreground whitespace-nowrap">{idx + 1}</TableCell>
                      <TableCell className="whitespace-nowrap">
                        {row.matched ? (
                          <Badge variant="outline" className="text-xs text-emerald-600 border-emerald-300">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            已匹配
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-xs text-amber-600 border-amber-300">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            未匹配
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-sm font-medium whitespace-nowrap">{row.hotelName}</TableCell>
                      <TableCell className="text-sm whitespace-nowrap">{row.city}</TableCell>
                      <TableCell className="text-sm whitespace-nowrap">{row.roomType}</TableCell>
                      <TableCell className="text-sm whitespace-nowrap">{row.priceType || '-'}</TableCell>
                      <TableCell className="text-sm font-medium whitespace-nowrap">
                        {row.priceType?.includes('折扣') || row.priceType?.toLowerCase().includes('discount')
                          ? (row.discountRate ? `${row.discountRate}%` : '-')
                          : (row.agreementPrice ? `¥${row.agreementPrice}` : '-')
                        }
                      </TableCell>
                      <TableCell className="text-sm whitespace-nowrap">{row.breakfast || '-'}</TableCell>
                      <TableCell className="text-sm whitespace-nowrap">{row.lra || '-'}</TableCell>
                      <TableCell className="text-sm whitespace-nowrap">{row.cancelPolicy || '-'}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {unmatchedCount > 0 && (
              <div className="flex items-start gap-2 p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg border border-amber-200 dark:border-amber-800">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-800 dark:text-amber-300">
                  <span className="font-medium">{unmatchedCount} 条记录未匹配到现有门店/房型</span>
                  <span className="block mt-0.5">未匹配的数据将被跳过，仅导入已匹配的报价数据</span>
                </div>
              </div>
            )}
          </div>
        )}

        <DialogFooter>
          {step === 'preview' && (
            <>
              <Button variant="outline" onClick={() => { setStep('upload'); setParsedRows([]); setFileName(''); }}>
                重新上传
              </Button>
              <Button onClick={handleConfirmImport} disabled={matchedCount === 0} className="gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                确认导入 ({matchedCount} 条)
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
