import { useState, useMemo, useCallback } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import { toast } from '@/hooks/use-toast';
import {
  MapPin,
  RefreshCw,
  PlusCircle,
  CalendarClock,
  PackagePlus,
  AlertTriangle,
  ArrowRightLeft,
  TrendingDown,
  Ban,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

// ─── Mock: Projects ───
const projects = [
  { id: 'proj-1', name: '2025年度全国协议酒店签约项目' },
  { id: 'proj-2', name: '华南区域补充签约项目' },
];

// ─── Mock: City coverage data ───
interface CityHeatData {
  id: string;
  city: string;
  province: string;
  agreementCount: number;
  demandCount: number;
  coverageRate: number; // 0-100
  status: 'sufficient' | 'insufficient' | 'gap';
  // rough position on a simplified China map (percentage)
  x: number;
  y: number;
}

const cityHeatData: CityHeatData[] = [
  { id: 'c1', city: '北京', province: '北京', agreementCount: 42, demandCount: 45, coverageRate: 93, status: 'sufficient', x: 72, y: 22 },
  { id: 'c2', city: '上海', province: '上海', agreementCount: 38, demandCount: 40, coverageRate: 95, status: 'sufficient', x: 82, y: 48 },
  { id: 'c3', city: '深圳', province: '广东', agreementCount: 28, demandCount: 30, coverageRate: 93, status: 'sufficient', x: 75, y: 72 },
  { id: 'c4', city: '广州', province: '广东', agreementCount: 22, demandCount: 25, coverageRate: 88, status: 'sufficient', x: 72, y: 70 },
  { id: 'c5', city: '成都', province: '四川', agreementCount: 10, demandCount: 18, coverageRate: 56, status: 'insufficient', x: 45, y: 52 },
  { id: 'c6', city: '武汉', province: '湖北', agreementCount: 8, demandCount: 15, coverageRate: 53, status: 'insufficient', x: 65, y: 50 },
  { id: 'c7', city: '杭州', province: '浙江', agreementCount: 18, demandCount: 20, coverageRate: 90, status: 'sufficient', x: 82, y: 46 },
  { id: 'c8', city: '南京', province: '江苏', agreementCount: 15, demandCount: 18, coverageRate: 83, status: 'sufficient', x: 78, y: 42 },
  { id: 'c9', city: '前海', province: '广东', agreementCount: 0, demandCount: 8, coverageRate: 0, status: 'gap', x: 73, y: 74 },
  { id: 'c10', city: '光明', province: '广东', agreementCount: 0, demandCount: 5, coverageRate: 0, status: 'gap', x: 74, y: 73 },
  { id: 'c11', city: '西安', province: '陕西', agreementCount: 6, demandCount: 12, coverageRate: 50, status: 'insufficient', x: 52, y: 38 },
  { id: 'c12', city: '重庆', province: '重庆', agreementCount: 7, demandCount: 14, coverageRate: 50, status: 'insufficient', x: 48, y: 52 },
];

// ─── Mock: Tab 1 - 汰换建议 ───
interface ReplacementSuggestion {
  id: string;
  hotelName: string;
  city: string;
  issueType: string;
  issueDetail: string;
  replacementHotel: string;
  replacementScore: number;
}
const replacementSuggestions: ReplacementSuggestion[] = [
  { id: 'r1', hotelName: '北京朝阳某酒店', city: '北京', issueType: '拒单率高', issueDetail: '近30天拒单率38%', replacementHotel: '北京亮马河希尔顿', replacementScore: 92 },
  { id: 'r2', hotelName: '深圳福田某酒店', city: '深圳', issueType: '履约分低', issueDetail: '履约综合分58分', replacementHotel: '深圳南山希尔顿', replacementScore: 90 },
  { id: 'r3', hotelName: '上海静安某酒店', city: '上海', issueType: 'LRA未达标', issueDetail: 'LRA达成率仅52%', replacementHotel: '上海静安瑞吉酒店', replacementScore: 87 },
  { id: 'r4', hotelName: '成都武侯某酒店', city: '成都', issueType: '投诉率高', issueDetail: '季度投诉6次', replacementHotel: '成都天府凯悦', replacementScore: 86 },
  { id: 'r5', hotelName: '广州越秀某酒店', city: '广州', issueType: '响应超时', issueDetail: '平均响应4.2小时', replacementHotel: '广州天河丽思卡尔顿', replacementScore: 94 },
];

// ─── Mock: Tab 2 - 补充签约建议 ───
interface SupplementSuggestion {
  id: string;
  city: string;
  area: string;
  gapCount: number;
  poiName: string;
  recommendedHotels: string[];
}
const supplementSuggestions: SupplementSuggestion[] = [
  { id: 's1', city: '前海', area: '前海自贸区', gapCount: 3, poiName: '前海办公室', recommendedHotels: ['前海华侨城JW万豪', '前海深铁皇冠假日', '前海凯悦'] },
  { id: 's2', city: '光明', area: '光明科学城', gapCount: 2, poiName: '光明研发中心', recommendedHotels: ['光明希尔顿花园', '光明万枫酒店'] },
  { id: 's3', city: '成都', area: '天府新区', gapCount: 3, poiName: '成都分公司', recommendedHotels: ['成都天府凯悦', '成都天府万豪', '成都天府希尔顿'] },
  { id: 's4', city: '武汉', area: '光谷片区', gapCount: 2, poiName: '武汉技术中心', recommendedHotels: ['武汉光谷希尔顿', '武汉光谷皇冠假日'] },
  { id: 's5', city: '西安', area: '高新区', gapCount: 2, poiName: '西安办事处', recommendedHotels: ['西安高新万豪', '西安高新希尔顿'] },
];

// ─── Mock: Tab 3 - 续签优化 ───
interface RenewalSuggestion {
  id: string;
  hotelName: string;
  city: string;
  expiryDate: string;
  daysToExpiry: number;
  lastYearNights: number;
  complianceScore: number;
  suggestedAction: 'renew' | 'no-renew' | 'renegotiate';
  reason: string;
}
const renewalSuggestions: RenewalSuggestion[] = [
  { id: 'rn1', hotelName: '北京国贸大酒店', city: '北京', expiryDate: '2025-04-15', daysToExpiry: 44, lastYearNights: 1500, complianceScore: 95, suggestedAction: 'renew', reason: '履约优秀，间夜量大' },
  { id: 'rn2', hotelName: '上海浦东香格里拉', city: '上海', expiryDate: '2025-04-20', daysToExpiry: 49, lastYearNights: 1100, complianceScore: 93, suggestedAction: 'renew', reason: '核心POI覆盖，履约良好' },
  { id: 'rn3', hotelName: '深圳蛇口希尔顿南海', city: '深圳', expiryDate: '2025-03-30', daysToExpiry: 28, lastYearNights: 600, complianceScore: 72, suggestedAction: 'renegotiate', reason: '价格偏高，建议重新议价' },
  { id: 'rn4', hotelName: '成都太古里博舍', city: '成都', expiryDate: '2025-05-01', daysToExpiry: 60, lastYearNights: 400, complianceScore: 88, suggestedAction: 'renew', reason: '特色酒店，客户满意度高' },
  { id: 'rn5', hotelName: '广州越秀某酒店', city: '广州', expiryDate: '2025-03-20', daysToExpiry: 18, lastYearNights: 200, complianceScore: 45, suggestedAction: 'no-renew', reason: '履约差，投诉多，建议汰换' },
  { id: 'rn6', hotelName: '武汉某连锁酒店', city: '武汉', expiryDate: '2025-04-10', daysToExpiry: 39, lastYearNights: 350, complianceScore: 65, suggestedAction: 'renegotiate', reason: '间夜量尚可但服务需改善' },
];

// ─── Helpers ───
function getStatusColor(status: 'sufficient' | 'insufficient' | 'gap') {
  switch (status) {
    case 'sufficient': return 'hsl(142, 71%, 45%)';
    case 'insufficient': return 'hsl(38, 92%, 50%)';
    case 'gap': return 'hsl(0, 84%, 60%)';
  }
}

function getActionConfig(action: 'renew' | 'no-renew' | 'renegotiate') {
  switch (action) {
    case 'renew': return { label: '续签', icon: CheckCircle2, className: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    case 'no-renew': return { label: '不续签', icon: Ban, className: 'bg-rose-50 text-rose-700 border-rose-200' };
    case 'renegotiate': return { label: '重新议价', icon: MessageSquare, className: 'bg-amber-50 text-amber-700 border-amber-200' };
  }
}

// ─── Page Component ───
export default function HotelRecommendation() {
  const [selectedProject, setSelectedProject] = useState(projects[0].id);
  const [activeTab, setActiveTab] = useState('replacement');
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  // Selections per tab
  const [selectedReplacements, setSelectedReplacements] = useState<Set<string>>(new Set());
  const [selectedSupplements, setSelectedSupplements] = useState<Set<string>>(new Set());
  const [selectedRenewals, setSelectedRenewals] = useState<Set<string>>(new Set());

  const totalSelected = selectedReplacements.size + selectedSupplements.size + selectedRenewals.size;

  const toggleSelection = useCallback((set: Set<string>, setFn: React.Dispatch<React.SetStateAction<Set<string>>>, id: string) => {
    setFn(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleGenerateBatch = useCallback(() => {
    toast({
      title: '批次创建成功',
      description: `已将 ${totalSelected} 条建议生成为新批次`,
    });
    setSelectedReplacements(new Set());
    setSelectedSupplements(new Set());
    setSelectedRenewals(new Set());
  }, [totalSelected]);

  // Filter data by selected city
  const filteredReplacements = selectedCity
    ? replacementSuggestions.filter(r => r.city === selectedCity)
    : replacementSuggestions;
  const filteredSupplements = selectedCity
    ? supplementSuggestions.filter(s => s.city === selectedCity)
    : supplementSuggestions;
  const filteredRenewals = selectedCity
    ? renewalSuggestions.filter(r => r.city === selectedCity)
    : renewalSuggestions;

  return (
    <>
      <AppLayout>
        <div className="space-y-4 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">结构优化分析</h1>
              <p className="text-muted-foreground text-sm">基于项目履约数据的签约酒店结构优化建议</p>
            </div>
            <Select value={selectedProject} onValueChange={setSelectedProject}>
              <SelectTrigger className="w-[320px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {projects.map(p => (
                  <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Main layout: left map + right tabs */}
          <div className="grid grid-cols-12 gap-4" style={{ minHeight: '600px' }}>
            {/* Left: Map */}
            <div className="col-span-5">
              <Card className="h-full">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    城市协议覆盖热力图
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  {/* Simplified China map with city dots */}
                  <div className="relative bg-muted/30 rounded-lg border border-border overflow-hidden" style={{ height: '480px' }}>
                    {/* China outline placeholder - SVG simplified */}
                    <svg viewBox="0 0 100 100" className="w-full h-full" style={{ opacity: 0.08 }}>
                      <path d="M30,15 Q50,5 75,18 Q85,25 82,40 Q88,50 80,60 Q82,70 75,78 Q65,82 55,75 Q45,80 35,75 Q25,70 28,60 Q20,50 25,40 Q18,30 30,15Z" fill="currentColor" />
                    </svg>

                    {/* City dots */}
                    {cityHeatData.map(city => (
                      <button
                        key={city.id}
                        className={cn(
                          'absolute flex flex-col items-center gap-0.5 transition-all duration-200 group',
                          selectedCity === city.city ? 'z-10 scale-125' : 'z-1 hover:scale-110'
                        )}
                        style={{
                          left: `${city.x}%`,
                          top: `${city.y}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                        onClick={() => setSelectedCity(prev => prev === city.city ? null : city.city)}
                      >
                        <div
                          className={cn(
                            'w-3 h-3 rounded-full border-2 border-white shadow-md transition-all',
                            selectedCity === city.city && 'ring-2 ring-offset-1',
                          )}
                          style={{
                            backgroundColor: getStatusColor(city.status),
                          }}
                        />
                        <span className={cn(
                          'text-[10px] font-medium leading-none whitespace-nowrap',
                          selectedCity === city.city ? 'text-foreground font-semibold' : 'text-muted-foreground'
                        )}>
                          {city.city}
                        </span>
                        {/* Tooltip on hover */}
                        <div className="absolute bottom-full mb-2 hidden group-hover:block bg-popover border border-border rounded-lg shadow-lg p-2 min-w-[140px] text-left z-20">
                          <div className="text-xs font-semibold mb-1">{city.city}</div>
                          <div className="text-[10px] text-muted-foreground space-y-0.5">
                            <div>协议酒店: {city.agreementCount}</div>
                            <div>需求数量: {city.demandCount}</div>
                            <div className="flex items-center gap-1">
                              覆盖率:
                              <span style={{ color: getStatusColor(city.status) }} className="font-medium">
                                {city.coverageRate}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Legend */}
                  <div className="flex items-center justify-center gap-4 mt-3">
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: getStatusColor('sufficient') }} />
                      <span className="text-muted-foreground">覆盖充足</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: getStatusColor('insufficient') }} />
                      <span className="text-muted-foreground">覆盖不足</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: getStatusColor('gap') }} />
                      <span className="text-muted-foreground">覆盖缺口</span>
                    </div>
                  </div>

                  {/* City stats list */}
                  <div className="mt-3 space-y-1 max-h-[160px] overflow-y-auto">
                    {cityHeatData
                      .sort((a, b) => a.coverageRate - b.coverageRate)
                      .map(city => (
                        <button
                          key={city.id}
                          className={cn(
                            'w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs transition-colors',
                            selectedCity === city.city ? 'bg-primary/5 border border-primary/20' : 'hover:bg-muted/60'
                          )}
                          onClick={() => setSelectedCity(prev => prev === city.city ? null : city.city)}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: getStatusColor(city.status) }}
                            />
                            <span className="font-medium">{city.city}</span>
                          </div>
                          <div className="flex items-center gap-3 text-muted-foreground">
                            <span>{city.agreementCount}/{city.demandCount}</span>
                            <span
                              className="font-medium min-w-[36px] text-right"
                              style={{ color: getStatusColor(city.status) }}
                            >
                              {city.coverageRate}%
                            </span>
                          </div>
                        </button>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right: Tabs */}
            <div className="col-span-7 flex flex-col">
              <Card className="flex-1 flex flex-col">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
                  <div className="px-4 pt-4">
                    <TabsList className="w-full">
                      <TabsTrigger value="replacement" className="flex-1 gap-1.5">
                        <ArrowRightLeft className="w-3.5 h-3.5" />
                        汰换建议
                        <Badge variant="secondary" className="ml-1 text-[10px] px-1.5">{replacementSuggestions.length}</Badge>
                      </TabsTrigger>
                      <TabsTrigger value="supplement" className="flex-1 gap-1.5">
                        <PlusCircle className="w-3.5 h-3.5" />
                        补充签约
                        <Badge variant="secondary" className="ml-1 text-[10px] px-1.5">{supplementSuggestions.length}</Badge>
                      </TabsTrigger>
                      <TabsTrigger value="renewal" className="flex-1 gap-1.5">
                        <CalendarClock className="w-3.5 h-3.5" />
                        续签优化
                        <Badge variant="secondary" className="ml-1 text-[10px] px-1.5">{renewalSuggestions.length}</Badge>
                      </TabsTrigger>
                    </TabsList>
                  </div>

                  {selectedCity && (
                    <div className="px-4 pt-2">
                      <Badge variant="outline" className="text-xs gap-1">
                        <MapPin className="w-3 h-3" />
                        筛选: {selectedCity}
                        <button className="ml-1 hover:text-destructive" onClick={() => setSelectedCity(null)}>×</button>
                      </Badge>
                    </div>
                  )}

                  {/* Tab 1: 汰换建议 */}
                  <TabsContent value="replacement" className="flex-1 px-4 pb-4 mt-0">
                    <div className="rounded-md border border-border overflow-hidden mt-3">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/30">
                            <TableHead className="w-10"><Checkbox checked={selectedReplacements.size === filteredReplacements.length && filteredReplacements.length > 0} onCheckedChange={(checked) => { if (checked) setSelectedReplacements(new Set(filteredReplacements.map(r => r.id))); else setSelectedReplacements(new Set()); }} /></TableHead>
                            <TableHead>酒店名称</TableHead>
                            <TableHead>城市</TableHead>
                            <TableHead>问题类型</TableHead>
                            <TableHead>问题详情</TableHead>
                            <TableHead>推荐替代酒店</TableHead>
                            <TableHead className="text-center">评分</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredReplacements.map(r => (
                            <TableRow key={r.id} className={cn(selectedReplacements.has(r.id) && 'bg-primary/5')}>
                              <TableCell><Checkbox checked={selectedReplacements.has(r.id)} onCheckedChange={() => toggleSelection(selectedReplacements, setSelectedReplacements, r.id)} /></TableCell>
                              <TableCell className="font-medium">{r.hotelName}</TableCell>
                              <TableCell>{r.city}</TableCell>
                              <TableCell>
                                <Badge variant="outline" className="bg-rose-50 text-rose-600 border-rose-200 text-[10px]">
                                  <AlertTriangle className="w-3 h-3 mr-1" />
                                  {r.issueType}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-muted-foreground text-xs">{r.issueDetail}</TableCell>
                              <TableCell>
                                <span className="text-primary font-medium text-xs">→ {r.replacementHotel}</span>
                              </TableCell>
                              <TableCell className="text-center">
                                <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 text-[10px]">{r.replacementScore}</Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                          {filteredReplacements.length === 0 && (
                            <TableRow>
                              <TableCell colSpan={7} className="text-center py-8 text-muted-foreground text-sm">
                                该城市暂无汰换建议
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  </TabsContent>

                  {/* Tab 2: 补充签约建议 */}
                  <TabsContent value="supplement" className="flex-1 px-4 pb-4 mt-0">
                    <div className="rounded-md border border-border overflow-hidden mt-3">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/30">
                            <TableHead className="w-10"><Checkbox checked={selectedSupplements.size === filteredSupplements.length && filteredSupplements.length > 0} onCheckedChange={(checked) => { if (checked) setSelectedSupplements(new Set(filteredSupplements.map(s => s.id))); else setSelectedSupplements(new Set()); }} /></TableHead>
                            <TableHead>城市</TableHead>
                            <TableHead>区域</TableHead>
                            <TableHead>关联POI</TableHead>
                            <TableHead className="text-center">缺口数量</TableHead>
                            <TableHead>推荐酒店</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredSupplements.map(s => (
                            <TableRow key={s.id} className={cn(selectedSupplements.has(s.id) && 'bg-primary/5')}>
                              <TableCell><Checkbox checked={selectedSupplements.has(s.id)} onCheckedChange={() => toggleSelection(selectedSupplements, setSelectedSupplements, s.id)} /></TableCell>
                              <TableCell className="font-medium">{s.city}</TableCell>
                              <TableCell>{s.area}</TableCell>
                              <TableCell className="text-xs text-muted-foreground">{s.poiName}</TableCell>
                              <TableCell className="text-center">
                                <Badge variant="outline" className="bg-amber-50 text-amber-600 border-amber-200 text-[10px]">{s.gapCount} 家</Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex flex-wrap gap-1">
                                  {s.recommendedHotels.map((h, i) => (
                                    <Badge key={i} variant="secondary" className="text-[10px]">{h}</Badge>
                                  ))}
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                          {filteredSupplements.length === 0 && (
                            <TableRow>
                              <TableCell colSpan={6} className="text-center py-8 text-muted-foreground text-sm">
                                该城市暂无补充签约建议
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  </TabsContent>

                  {/* Tab 3: 续签优化 */}
                  <TabsContent value="renewal" className="flex-1 px-4 pb-4 mt-0">
                    <div className="rounded-md border border-border overflow-hidden mt-3">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/30">
                            <TableHead className="w-10"><Checkbox checked={selectedRenewals.size === filteredRenewals.length && filteredRenewals.length > 0} onCheckedChange={(checked) => { if (checked) setSelectedRenewals(new Set(filteredRenewals.map(r => r.id))); else setSelectedRenewals(new Set()); }} /></TableHead>
                            <TableHead>酒店名称</TableHead>
                            <TableHead>城市</TableHead>
                            <TableHead>到期时间</TableHead>
                            <TableHead className="text-center">剩余天数</TableHead>
                            <TableHead className="text-center">履约分</TableHead>
                            <TableHead>建议动作</TableHead>
                            <TableHead>原因</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredRenewals.map(r => {
                            const actionConfig = getActionConfig(r.suggestedAction);
                            const ActionIcon = actionConfig.icon;
                            return (
                              <TableRow key={r.id} className={cn(selectedRenewals.has(r.id) && 'bg-primary/5')}>
                                <TableCell><Checkbox checked={selectedRenewals.has(r.id)} onCheckedChange={() => toggleSelection(selectedRenewals, setSelectedRenewals, r.id)} /></TableCell>
                                <TableCell className="font-medium">{r.hotelName}</TableCell>
                                <TableCell>{r.city}</TableCell>
                                <TableCell className="text-xs">{r.expiryDate}</TableCell>
                                <TableCell className="text-center">
                                  <Badge variant="outline" className={cn(
                                    'text-[10px]',
                                    r.daysToExpiry <= 30 ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-muted text-muted-foreground'
                                  )}>
                                    {r.daysToExpiry}天
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-center">
                                  <span className={cn(
                                    'text-xs font-medium',
                                    r.complianceScore >= 80 ? 'text-emerald-600' : r.complianceScore >= 60 ? 'text-amber-600' : 'text-rose-600'
                                  )}>
                                    {r.complianceScore}
                                  </span>
                                </TableCell>
                                <TableCell>
                                  <Badge variant="outline" className={cn('text-[10px] gap-1', actionConfig.className)}>
                                    <ActionIcon className="w-3 h-3" />
                                    {actionConfig.label}
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-muted-foreground text-xs max-w-[160px] truncate">{r.reason}</TableCell>
                              </TableRow>
                            );
                          })}
                          {filteredRenewals.length === 0 && (
                            <TableRow>
                              <TableCell colSpan={8} className="text-center py-8 text-muted-foreground text-sm">
                                该城市暂无续签优化建议
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  </TabsContent>
                </Tabs>
              </Card>
            </div>
          </div>

          {/* Bottom: Generate batch button */}
          {totalSelected > 0 && (
            <div className="sticky bottom-0 bg-background/95 backdrop-blur-sm border-t border-border -mx-6 px-6 py-4 flex items-center justify-between animate-fade-in">
              <div className="flex items-center gap-3 text-sm">
                <span className="text-muted-foreground">已选择:</span>
                {selectedReplacements.size > 0 && (
                  <Badge variant="secondary" className="text-xs">汰换 {selectedReplacements.size} 条</Badge>
                )}
                {selectedSupplements.size > 0 && (
                  <Badge variant="secondary" className="text-xs">补充 {selectedSupplements.size} 条</Badge>
                )}
                {selectedRenewals.size > 0 && (
                  <Badge variant="secondary" className="text-xs">续签 {selectedRenewals.size} 条</Badge>
                )}
              </div>
              <Button size="lg" onClick={handleGenerateBatch} className="px-8">
                <PackagePlus className="w-4 h-4 mr-2" />
                将选中建议生成为新批次 ({totalSelected})
              </Button>
            </div>
          )}
        </div>
      </AppLayout>

      <RoleSwitcher />
    </>
  );
}
