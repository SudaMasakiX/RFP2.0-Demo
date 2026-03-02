import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { DEFAULT_CENTER, DEFAULT_ZOOM } from '@/config/amap';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from '@/hooks/use-toast';
import {
  MapPin,
  PlusCircle,
  CalendarClock,
  PackagePlus,
  AlertTriangle,
  ArrowRightLeft,
  Ban,
  CheckCircle2,
  MessageSquare,
  FolderKanban,
  Hotel,
  CalendarDays,
  Target,
  ArrowRight,
  Star,
  TrendingDown,
  Clock,
  Building2,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ─── Mock: Projects ───
const projects = [
  { id: 'proj-1', name: '2025年度全国协议酒店签约项目', hotelCount: 328, period: '2025.01 - 2025.12', replacementCount: 5, gapCount: 12, renewalCount: 6 },
  { id: 'proj-2', name: '华南区域补充签约项目', hotelCount: 86, period: '2025.03 - 2025.12', replacementCount: 2, gapCount: 5, renewalCount: 3 },
];

// ─── Mock: POI coverage data ───
interface POIHeatData {
  id: string;
  name: string;
  type: '总部' | '分公司' | '办事处' | '研发中心' | '驻场处';
  city: string;
  address: string;
  agreementCount: number;
  demandCount: number;
  coverageRate: number;
  status: 'sufficient' | 'insufficient' | 'gap';
  latitude: number;
  longitude: number;
}

const poiHeatData: POIHeatData[] = [
  { id: 'p1', name: '北京总部', type: '总部', city: '北京', address: '朝阳区建国路88号', agreementCount: 42, demandCount: 45, coverageRate: 93, status: 'sufficient', latitude: 39.9087, longitude: 116.4605 },
  { id: 'p2', name: '上海分公司', type: '分公司', city: '上海', address: '浦东新区陆家嘴环路1000号', agreementCount: 38, demandCount: 40, coverageRate: 95, status: 'sufficient', latitude: 31.2361, longitude: 121.5070 },
  { id: 'p3', name: '深圳研发中心', type: '研发中心', city: '深圳', address: '南山区科技园南区', agreementCount: 28, demandCount: 30, coverageRate: 93, status: 'sufficient', latitude: 22.5350, longitude: 113.9420 },
  { id: 'p4', name: '广州办事处', type: '办事处', city: '广州', address: '天河区珠江新城', agreementCount: 22, demandCount: 25, coverageRate: 88, status: 'sufficient', latitude: 23.1291, longitude: 113.2644 },
  { id: 'p5', name: '成都分公司', type: '分公司', city: '成都', address: '高新区天府大道999号', agreementCount: 10, demandCount: 18, coverageRate: 56, status: 'insufficient', latitude: 30.5728, longitude: 104.0668 },
  { id: 'p6', name: '武汉技术中心', type: '驻场处', city: '武汉', address: '东湖高新区光谷大道', agreementCount: 8, demandCount: 15, coverageRate: 53, status: 'insufficient', latitude: 30.5928, longitude: 114.3055 },
  { id: 'p7', name: '杭州办事处', type: '办事处', city: '杭州', address: '西湖区文三路', agreementCount: 18, demandCount: 20, coverageRate: 90, status: 'sufficient', latitude: 30.2741, longitude: 120.1551 },
  { id: 'p8', name: '南京分公司', type: '分公司', city: '南京', address: '鼓楼区中山北路', agreementCount: 15, demandCount: 18, coverageRate: 83, status: 'sufficient', latitude: 32.0603, longitude: 118.7969 },
  { id: 'p9', name: '前海办公室', type: '办事处', city: '深圳', address: '前海自贸区梦海大道', agreementCount: 0, demandCount: 8, coverageRate: 0, status: 'gap', latitude: 22.5270, longitude: 113.8990 },
  { id: 'p10', name: '光明研发中心', type: '研发中心', city: '深圳', address: '光明区科学城', agreementCount: 0, demandCount: 5, coverageRate: 0, status: 'gap', latitude: 22.6490, longitude: 113.9360 },
  { id: 'p11', name: '西安办事处', type: '办事处', city: '西安', address: '高新区锦业路', agreementCount: 6, demandCount: 12, coverageRate: 50, status: 'insufficient', latitude: 34.3416, longitude: 108.9398 },
  { id: 'p12', name: '重庆驻场处', type: '驻场处', city: '重庆', address: '渝北区新南路', agreementCount: 7, demandCount: 14, coverageRate: 50, status: 'insufficient', latitude: 29.4316, longitude: 106.9123 },
];

// ─── Mock: Tab 1 - 汰换建议 ───
interface ReplacementSuggestion {
  id: string;
  hotelName: string;
  poiName: string;
  city: string;
  issueType: string;
  issueDetail: string;
  replacementHotel: string;
  replacementScore: number;
}
const replacementSuggestions: ReplacementSuggestion[] = [
  { id: 'r1', hotelName: '北京朝阳大悦酒店', poiName: '北京总部', city: '北京', issueType: '拒单率高', issueDetail: '近30天拒单率38%', replacementHotel: '北京亮马河希尔顿', replacementScore: 92 },
  { id: 'r2', hotelName: '深圳福田皇庭V酒店', poiName: '深圳研发中心', city: '深圳', issueType: '履约分低', issueDetail: '履约综合分58分', replacementHotel: '深圳南山希尔顿', replacementScore: 90 },
  { id: 'r3', hotelName: '上海静安昆仑大酒店', poiName: '上海分公司', city: '上海', issueType: 'LRA未达标', issueDetail: 'LRA达成率仅52%', replacementHotel: '上海静安瑞吉酒店', replacementScore: 87 },
  { id: 'r4', hotelName: '成都武侯智选假日', poiName: '成都分公司', city: '成都', issueType: '投诉率高', issueDetail: '季度投诉6次', replacementHotel: '成都天府凯悦', replacementScore: 86 },
  { id: 'r5', hotelName: '广州越秀国际大酒店', poiName: '广州办事处', city: '广州', issueType: '响应超时', issueDetail: '平均响应4.2小时', replacementHotel: '广州天河丽思卡尔顿', replacementScore: 94 },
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
  poiName: string;
  city: string;
  expiryDate: string;
  daysToExpiry: number;
  lastYearNights: number;
  complianceScore: number;
  suggestedAction: 'renew' | 'no-renew' | 'renegotiate';
  reason: string;
}
const renewalSuggestions: RenewalSuggestion[] = [
  { id: 'rn1', hotelName: '北京国贸大酒店', poiName: '北京总部', city: '北京', expiryDate: '2025-04-15', daysToExpiry: 44, lastYearNights: 1500, complianceScore: 95, suggestedAction: 'renew', reason: '履约优秀，间夜量大' },
  { id: 'rn2', hotelName: '上海浦东香格里拉', poiName: '上海分公司', city: '上海', expiryDate: '2025-04-20', daysToExpiry: 49, lastYearNights: 1100, complianceScore: 93, suggestedAction: 'renew', reason: '核心POI覆盖，履约良好' },
  { id: 'rn3', hotelName: '深圳蛇口希尔顿南海', poiName: '深圳研发中心', city: '深圳', expiryDate: '2025-03-30', daysToExpiry: 28, lastYearNights: 600, complianceScore: 72, suggestedAction: 'renegotiate', reason: '价格偏高，建议重新议价' },
  { id: 'rn4', hotelName: '成都太古里博舍', poiName: '成都分公司', city: '成都', expiryDate: '2025-05-01', daysToExpiry: 60, lastYearNights: 400, complianceScore: 88, suggestedAction: 'renew', reason: '特色酒店，客户满意度高' },
  { id: 'rn5', hotelName: '广州越秀国际大酒店', poiName: '广州办事处', city: '广州', expiryDate: '2025-03-20', daysToExpiry: 18, lastYearNights: 200, complianceScore: 45, suggestedAction: 'no-renew', reason: '履约差，投诉多，建议汰换' },
  { id: 'rn6', hotelName: '武汉光谷金盾大酒店', poiName: '武汉技术中心', city: '武汉', expiryDate: '2025-04-10', daysToExpiry: 39, lastYearNights: 350, complianceScore: 65, suggestedAction: 'renegotiate', reason: '间夜量尚可但服务需改善' },
];

// ─── Helpers ───
function getStatusColor(status: 'sufficient' | 'insufficient' | 'gap') {
  switch (status) {
    case 'sufficient': return 'hsl(var(--success))';
    case 'insufficient': return 'hsl(var(--warning))';
    case 'gap': return 'hsl(var(--destructive))';
  }
}

function getStatusBg(status: 'sufficient' | 'insufficient' | 'gap') {
  switch (status) {
    case 'sufficient': return 'bg-success/10 text-success';
    case 'insufficient': return 'bg-warning/10 text-warning';
    case 'gap': return 'bg-destructive/10 text-destructive';
  }
}

function getActionConfig(action: 'renew' | 'no-renew' | 'renegotiate') {
  switch (action) {
    case 'renew': return { label: '续签', icon: CheckCircle2, className: 'bg-success/10 text-success border-success/20' };
    case 'no-renew': return { label: '不续签', icon: Ban, className: 'bg-destructive/10 text-destructive border-destructive/20' };
    case 'renegotiate': return { label: '重新议价', icon: MessageSquare, className: 'bg-warning/10 text-warning border-warning/20' };
  }
}

// ─── AMap Coverage Component ───
function createPOIMarkerContent(poi: POIHeatData, isActive: boolean): HTMLElement {
  const colorMap = { sufficient: '#22c55e', insufficient: '#f59e0b', gap: '#ef4444' };
  const color = colorMap[poi.status];
  const typeIcon = poi.type === '总部' ? '🏢' : poi.type === '研发中心' ? '🔬' : poi.type === '驻场处' ? '📍' : '🏠';
  const el = document.createElement('div');
  el.style.cssText = `
    display: flex; flex-direction: column; align-items: center; gap: 2px; cursor: pointer;
    transition: transform 0.2s;
    transform: ${isActive ? 'scale(1.3)' : 'scale(1)'};
    z-index: ${isActive ? '10' : '1'};
  `;
  el.innerHTML = `
    <div style="display:flex; align-items:center; gap:3px; padding:3px 8px; background:white; border-radius:12px; border:2px solid ${color}; box-shadow:0 2px 8px ${color}44;">
      <span style="font-size:11px;">${typeIcon}</span>
      <span style="font-size:10px; font-weight:${isActive ? '700' : '600'}; color:${color}; white-space:nowrap;">${poi.name}</span>
    </div>
  `;
  return el;
}

function createPOIInfoContent(poi: POIHeatData): string {
  const colorMap = { sufficient: '#22c55e', insufficient: '#f59e0b', gap: '#ef4444' };
  const color = colorMap[poi.status];
  const statusLabel = poi.status === 'sufficient' ? '覆盖充足' : poi.status === 'insufficient' ? '覆盖不足' : '覆盖缺口';
  return `
    <div style="min-width:180px; padding:4px;">
      <div style="font-weight:600; font-size:14px; margin-bottom:4px;">${poi.name}</div>
      <div style="font-size:11px; color:#888; margin-bottom:6px;">${poi.type} · ${poi.city}</div>
      <div style="font-size:11px; color:#999; margin-bottom:6px;">📍 ${poi.address}</div>
      <div style="display:flex; gap:12px; font-size:12px; margin-bottom:4px;">
        <span>协议酒店: ${poi.agreementCount}</span>
        <span>需求: ${poi.demandCount}</span>
      </div>
      <div style="font-size:13px; font-weight:600; color:${color};">
        覆盖率 ${poi.coverageRate}% · ${statusLabel}
      </div>
    </div>
  `;
}

interface CoverageAMapProps {
  pois: POIHeatData[];
  selectedPOI: string | null;
  onSelectPOI: (poiName: string) => void;
}

function CoverageAMap({ pois, selectedPOI, onSelectPOI }: CoverageAMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<AMap.Map | null>(null);
  const markersRef = useRef<AMap.Marker[]>([]);
  const infoRef = useRef<AMap.InfoWindow | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    if (typeof window.AMap === 'undefined') return;
    const map = new window.AMap.Map(containerRef.current, {
      zoom: 4.5, center: [104.0, 35.5], viewMode: '2D', mapStyle: 'amap://styles/light',
    });
    map.addControl(new window.AMap.Scale());
    mapRef.current = map;
    return () => { map.destroy(); mapRef.current = null; };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current.forEach(m => map.remove(m));
    markersRef.current = [];
    if (infoRef.current) infoRef.current.close();
    const infoWindow = new window.AMap.InfoWindow({
      isCustom: false, autoMove: true, closeWhenClickMap: true,
      offset: new window.AMap.Pixel(0, -20),
    });
    infoRef.current = infoWindow;

    pois.forEach(poi => {
      const marker = new window.AMap.Marker({
        position: [poi.longitude, poi.latitude],
        content: createPOIMarkerContent(poi, selectedPOI === poi.name),
        offset: new window.AMap.Pixel(-40, -16),
        zIndex: selectedPOI === poi.name ? 10 : 1,
      });
      marker.on('click', () => {
        onSelectPOI(poi.name);
        infoWindow.setContent(createPOIInfoContent(poi));
        infoWindow.open(map, [poi.longitude, poi.latitude]);
      });
      map.add(marker);
      markersRef.current.push(marker);
    });
  }, [pois, selectedPOI, onSelectPOI]);

  useEffect(() => {
    if (!selectedPOI || !mapRef.current) return;
    const poi = pois.find(p => p.name === selectedPOI);
    if (poi) {
      mapRef.current.setZoomAndCenter(10, [poi.longitude, poi.latitude], false, 600);
    }
  }, [selectedPOI, pois]);

  if (typeof window.AMap === 'undefined') {
    return (
      <div className="flex items-center justify-center bg-muted/30 rounded-lg border border-dashed border-border" style={{ height: '420px' }}>
        <div className="text-center">
          <MapPin className="w-10 h-10 text-muted-foreground/40 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">地图加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border overflow-hidden" style={{ height: '420px' }}>
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}

// ─── Replacement Card Row ───
function ReplacementRow({ item, selected, onToggle }: { item: ReplacementSuggestion; selected: boolean; onToggle: () => void }) {
  return (
    <div className={cn(
      'group flex items-center gap-3 p-3 rounded-lg border transition-all',
      selected ? 'border-primary/30 bg-primary/[0.03]' : 'border-border/60 hover:border-border hover:bg-muted/30'
    )}>
      <Checkbox checked={selected} onCheckedChange={onToggle} className="shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <Building2 className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          <span className="font-medium text-sm truncate">{item.hotelName}</span>
          <Badge variant="outline" className="bg-destructive/8 text-destructive border-destructive/20 text-[10px] px-1.5 py-0 shrink-0">
            <AlertTriangle className="w-2.5 h-2.5 mr-0.5" />
            {item.issueType}
          </Badge>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />{item.poiName}
          </span>
          <span className="text-muted-foreground/50">·</span>
          <span>{item.issueDetail}</span>
        </div>
      </div>
      <div className="shrink-0 flex items-center gap-2 pl-3 border-l border-border/50">
        <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/50" />
        <div className="text-right">
          <div className="text-xs font-medium text-primary">{item.replacementHotel}</div>
          <div className="flex items-center justify-end gap-1 mt-0.5">
            <Star className="w-3 h-3 text-success fill-success" />
            <span className="text-[11px] font-semibold text-success">{item.replacementScore}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Supplement Card Row ───
function SupplementRow({ item, selected, onToggle }: { item: SupplementSuggestion; selected: boolean; onToggle: () => void }) {
  return (
    <div className={cn(
      'group flex items-center gap-3 p-3 rounded-lg border transition-all',
      selected ? 'border-primary/30 bg-primary/[0.03]' : 'border-border/60 hover:border-border hover:bg-muted/30'
    )}>
      <Checkbox checked={selected} onCheckedChange={onToggle} className="shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <Target className="w-3.5 h-3.5 text-warning shrink-0" />
          <span className="font-medium text-sm">{item.area}</span>
          <Badge variant="outline" className="bg-warning/8 text-warning border-warning/20 text-[10px] px-1.5 py-0">
            缺口 {item.gapCount} 家
          </Badge>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{item.poiName}</span>
          <span className="text-muted-foreground/50">·</span>
          <span>{item.city}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {item.recommendedHotels.map((h, i) => (
            <span key={i} className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-primary/5 text-primary border border-primary/10">
              <Building2 className="w-3 h-3" />
              {h}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Renewal Card Row ───
function RenewalRow({ item, selected, onToggle }: { item: RenewalSuggestion; selected: boolean; onToggle: () => void }) {
  const actionConfig = getActionConfig(item.suggestedAction);
  const ActionIcon = actionConfig.icon;
  return (
    <div className={cn(
      'group flex items-center gap-3 p-3 rounded-lg border transition-all',
      selected ? 'border-primary/30 bg-primary/[0.03]' : 'border-border/60 hover:border-border hover:bg-muted/30'
    )}>
      <Checkbox checked={selected} onCheckedChange={onToggle} className="shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <Building2 className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          <span className="font-medium text-sm truncate">{item.hotelName}</span>
          <Badge variant="outline" className={cn('text-[10px] px-1.5 py-0 gap-0.5 shrink-0', actionConfig.className)}>
            <ActionIcon className="w-2.5 h-2.5" />
            {actionConfig.label}
          </Badge>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{item.poiName}</span>
          <span className="text-muted-foreground/50">·</span>
          <span>{item.reason}</span>
        </div>
      </div>
      <div className="shrink-0 flex items-center gap-4 pl-3 border-l border-border/50 text-xs">
        <div className="text-center">
          <div className={cn(
            'text-sm font-semibold',
            item.complianceScore >= 80 ? 'text-success' : item.complianceScore >= 60 ? 'text-warning' : 'text-destructive'
          )}>
            {item.complianceScore}
          </div>
          <div className="text-[10px] text-muted-foreground">履约分</div>
        </div>
        <div className="text-center">
          <div className={cn(
            'text-sm font-semibold',
            item.daysToExpiry <= 30 ? 'text-destructive' : 'text-foreground'
          )}>
            {item.daysToExpiry}天
          </div>
          <div className="text-[10px] text-muted-foreground">剩余</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-semibold text-foreground">{item.lastYearNights}</div>
          <div className="text-[10px] text-muted-foreground">间夜</div>
        </div>
      </div>
    </div>
  );
}

// ─── Page Component ───
export default function HotelRecommendation() {
  const [selectedProject, setSelectedProject] = useState(projects[0].id);
  const currentProject = projects.find(p => p.id === selectedProject) || projects[0];
  const [activeTab, setActiveTab] = useState('replacement');
  const [selectedPOI, setSelectedPOI] = useState<string | null>(null);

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
    toast({ title: '批次创建成功', description: `已将 ${totalSelected} 条建议生成为新批次` });
    setSelectedReplacements(new Set());
    setSelectedSupplements(new Set());
    setSelectedRenewals(new Set());
  }, [totalSelected]);

  const filteredReplacements = selectedPOI ? replacementSuggestions.filter(r => r.poiName === selectedPOI) : replacementSuggestions;
  const filteredSupplements = selectedPOI ? supplementSuggestions.filter(s => s.poiName === selectedPOI) : supplementSuggestions;
  const filteredRenewals = selectedPOI ? renewalSuggestions.filter(r => r.poiName === selectedPOI) : renewalSuggestions;

  return (
    <>
      <AppLayout>
        <div className="space-y-4 animate-fade-in">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-bold">企业协议结构分析</h1>
            <p className="text-muted-foreground text-sm">基于项目履约数据的协议酒店结构优化建议</p>
          </div>

          {/* Project selector */}
          <Card className="border-primary/20 bg-primary/[0.02]">
            <CardContent className="py-4">
              <div className="flex items-center gap-3 mb-3">
                <FolderKanban className="w-5 h-5 text-primary" />
                <span className="font-semibold text-sm">选择分析项目</span>
              </div>
              <Tabs value={selectedProject} onValueChange={setSelectedProject}>
                <TabsList className="h-auto flex-wrap gap-1 bg-transparent p-0">
                  {projects.map((p) => (
                    <TabsTrigger key={p.id} value={p.id}
                      className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-md border data-[state=active]:border-primary border-border">
                      {p.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
              <div className="flex items-center gap-6 mt-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><Hotel className="w-3.5 h-3.5" />协议酒店 {currentProject.hotelCount} 家</span>
                <span className="flex items-center gap-1.5"><CalendarDays className="w-3.5 h-3.5" />{currentProject.period}</span>
                <span className="flex items-center gap-1.5"><ArrowRightLeft className="w-3.5 h-3.5" />汰换建议 {currentProject.replacementCount} 条</span>
                <span className="flex items-center gap-1.5"><Target className="w-3.5 h-3.5" />覆盖缺口 {currentProject.gapCount} 处</span>
                <span className="flex items-center gap-1.5"><CalendarClock className="w-3.5 h-3.5" />待续签 {currentProject.renewalCount} 家</span>
              </div>
            </CardContent>
          </Card>

          {/* Main layout */}
          <div className="grid grid-cols-12 gap-4" style={{ minHeight: '600px' }}>
            {/* Left: Map */}
            <div className="col-span-5">
              <Card className="h-full">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    POI协议覆盖分布
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CoverageAMap
                    pois={poiHeatData}
                    selectedPOI={selectedPOI}
                    onSelectPOI={(name) => setSelectedPOI(prev => prev === name ? null : name)}
                  />

                  {/* Legend */}
                  <div className="flex items-center justify-center gap-4 mt-3">
                    {(['sufficient', 'insufficient', 'gap'] as const).map(status => (
                      <div key={status} className="flex items-center gap-1.5 text-xs">
                        <span className={cn('w-2.5 h-2.5 rounded-full', getStatusBg(status).split(' ')[0])} style={{ backgroundColor: status === 'sufficient' ? '#22c55e' : status === 'insufficient' ? '#f59e0b' : '#ef4444' }} />
                        <span className="text-muted-foreground">{status === 'sufficient' ? '覆盖充足' : status === 'insufficient' ? '覆盖不足' : '覆盖缺口'}</span>
                      </div>
                    ))}
                  </div>

                  {/* POI list */}
                  <div className="mt-3 space-y-0.5 max-h-[160px] overflow-y-auto">
                    {[...poiHeatData]
                      .sort((a, b) => a.coverageRate - b.coverageRate)
                      .map(poi => (
                        <button
                          key={poi.id}
                          className={cn(
                            'w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs transition-colors',
                            selectedPOI === poi.name ? 'bg-primary/5 border border-primary/20' : 'hover:bg-muted/60'
                          )}
                          onClick={() => setSelectedPOI(prev => prev === poi.name ? null : poi.name)}
                        >
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: poi.status === 'sufficient' ? '#22c55e' : poi.status === 'insufficient' ? '#f59e0b' : '#ef4444' }} />
                            <span className="font-medium">{poi.name}</span>
                            <span className="text-muted-foreground">({poi.type})</span>
                          </div>
                          <div className="flex items-center gap-3 text-muted-foreground">
                            <span>{poi.agreementCount}/{poi.demandCount}</span>
                            <span className="font-medium min-w-[36px] text-right" style={{ color: poi.status === 'sufficient' ? '#22c55e' : poi.status === 'insufficient' ? '#f59e0b' : '#ef4444' }}>
                              {poi.coverageRate}%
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
                  <div className="px-4 pt-4 pb-2 border-b border-border/50">
                    <TabsList className="w-full bg-muted/40">
                      <TabsTrigger value="replacement" className="flex-1 gap-1.5 data-[state=active]:shadow-sm">
                        <ArrowRightLeft className="w-3.5 h-3.5" />
                        汰换建议
                        <Badge variant="secondary" className="ml-1 text-[10px] px-1.5 h-4 min-w-[20px] justify-center">{filteredReplacements.length}</Badge>
                      </TabsTrigger>
                      <TabsTrigger value="supplement" className="flex-1 gap-1.5 data-[state=active]:shadow-sm">
                        <PlusCircle className="w-3.5 h-3.5" />
                        补充签约
                        <Badge variant="secondary" className="ml-1 text-[10px] px-1.5 h-4 min-w-[20px] justify-center">{filteredSupplements.length}</Badge>
                      </TabsTrigger>
                      <TabsTrigger value="renewal" className="flex-1 gap-1.5 data-[state=active]:shadow-sm">
                        <CalendarClock className="w-3.5 h-3.5" />
                        续签优化
                        <Badge variant="secondary" className="ml-1 text-[10px] px-1.5 h-4 min-w-[20px] justify-center">{filteredRenewals.length}</Badge>
                      </TabsTrigger>
                    </TabsList>
                  </div>

                  {selectedPOI && (
                    <div className="px-4 pt-3">
                      <Badge variant="outline" className="text-xs gap-1 bg-primary/5 border-primary/20">
                        <MapPin className="w-3 h-3 text-primary" />
                        筛选: {selectedPOI}
                        <button className="ml-1 hover:text-destructive transition-colors" onClick={() => setSelectedPOI(null)}>×</button>
                      </Badge>
                    </div>
                  )}

                  {/* Tab 1: 汰换建议 */}
                  <TabsContent value="replacement" className="flex-1 px-4 pb-4 mt-0">
                    <div className="space-y-2 mt-3">
                      {filteredReplacements.map(r => (
                        <ReplacementRow
                          key={r.id}
                          item={r}
                          selected={selectedReplacements.has(r.id)}
                          onToggle={() => toggleSelection(selectedReplacements, setSelectedReplacements, r.id)}
                        />
                      ))}
                      {filteredReplacements.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                          <ArrowRightLeft className="w-8 h-8 mb-2 opacity-30" />
                          <span className="text-sm">该POI暂无汰换建议</span>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  {/* Tab 2: 补充签约 */}
                  <TabsContent value="supplement" className="flex-1 px-4 pb-4 mt-0">
                    <div className="space-y-2 mt-3">
                      {filteredSupplements.map(s => (
                        <SupplementRow
                          key={s.id}
                          item={s}
                          selected={selectedSupplements.has(s.id)}
                          onToggle={() => toggleSelection(selectedSupplements, setSelectedSupplements, s.id)}
                        />
                      ))}
                      {filteredSupplements.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                          <PlusCircle className="w-8 h-8 mb-2 opacity-30" />
                          <span className="text-sm">该POI暂无补充签约建议</span>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  {/* Tab 3: 续签优化 */}
                  <TabsContent value="renewal" className="flex-1 px-4 pb-4 mt-0">
                    <div className="space-y-2 mt-3">
                      {filteredRenewals.map(r => (
                        <RenewalRow
                          key={r.id}
                          item={r}
                          selected={selectedRenewals.has(r.id)}
                          onToggle={() => toggleSelection(selectedRenewals, setSelectedRenewals, r.id)}
                        />
                      ))}
                      {filteredRenewals.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                          <CalendarClock className="w-8 h-8 mb-2 opacity-30" />
                          <span className="text-sm">该POI暂无续签优化建议</span>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </Card>
            </div>
          </div>

          {/* Bottom: Generate batch */}
          {totalSelected > 0 && (
            <div className="sticky bottom-0 bg-background/95 backdrop-blur-sm border-t border-border -mx-6 px-6 py-4 flex items-center justify-between animate-fade-in">
              <div className="flex items-center gap-3 text-sm">
                <span className="text-muted-foreground">已选择:</span>
                {selectedReplacements.size > 0 && <Badge variant="secondary" className="text-xs">汰换 {selectedReplacements.size} 条</Badge>}
                {selectedSupplements.size > 0 && <Badge variant="secondary" className="text-xs">补充 {selectedSupplements.size} 条</Badge>}
                {selectedRenewals.size > 0 && <Badge variant="secondary" className="text-xs">续签 {selectedRenewals.size} 条</Badge>}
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
