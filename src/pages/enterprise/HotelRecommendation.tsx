import { useState, useMemo, useCallback } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { ViewModeToggle, type ViewMode } from '@/components/shared/ViewModeToggle';
import { POISelector, type POI } from '@/components/recommendation/POISelector';
import { RecommendedHotelCard, type RecommendedHotel } from '@/components/recommendation/RecommendedHotelCard';
import { CoverageGapPanel, type CoverageGap } from '@/components/recommendation/CoverageGapPanel';
import { RecommendationMapView } from '@/components/recommendation/RecommendationMapView';
import { SelectedHotelList } from '@/components/recommendation/SelectedHotelList';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import {
  Search,
  Filter,
  SlidersHorizontal,
  MapPin,
  Flame,
  TrendingUp,
  ShieldAlert,
  Building2,
  Target,
} from 'lucide-react';

// ─── Mock Data ───
const pois: POI[] = [
  { id: 'poi-1', name: '北京总部', city: '北京', address: '朝阳区建国路88号', employeeCount: 1200, currentCoverage: 82, latitude: 39.9087, longitude: 116.4605 },
  { id: 'poi-2', name: '上海分公司', city: '上海', address: '浦东新区陆家嘴环路1000号', employeeCount: 800, currentCoverage: 75, latitude: 31.2361, longitude: 121.5070 },
  { id: 'poi-3', name: '深圳研发中心', city: '深圳', address: '南山区科技园南区', employeeCount: 600, currentCoverage: 68, latitude: 22.5350, longitude: 113.9420 },
  { id: 'poi-4', name: '广州办事处', city: '广州', address: '天河区珠江新城', employeeCount: 300, currentCoverage: 55, latitude: 23.1291, longitude: 113.2644 },
  { id: 'poi-5', name: '成都分公司', city: '成都', address: '高新区天府大道999号', employeeCount: 400, currentCoverage: 60, latitude: 30.5728, longitude: 104.0668 },
];

const allRecommendedHotels: RecommendedHotel[] = [
  // 北京POI
  { id: 'h1', name: '北京国贸大酒店', brand: '香格里拉', starRating: 5, distance: '0.5km', heatScore: 96, rating: 4.9, price: '¥880', poi: '北京总部', roomCount: 320, potentialNights: 1500, competitiveScore: 92, complianceScore: 95, tags: ['五星', '商务首选', '高频出差'], latitude: 39.9100, longitude: 116.4620 },
  { id: 'h2', name: '北京柏悦酒店', brand: '凯悦', starRating: 5, distance: '1.2km', heatScore: 91, rating: 4.8, price: '¥1,080', poi: '北京总部', roomCount: 246, potentialNights: 800, competitiveScore: 88, complianceScore: 90, tags: ['五星', '高端商务'], latitude: 39.9150, longitude: 116.4580 },
  { id: 'h3', name: '北京金茂万丽酒店', brand: '万豪', starRating: 5, distance: '0.8km', heatScore: 87, rating: 4.6, price: '¥620', poi: '北京总部', roomCount: 280, potentialNights: 1200, competitiveScore: 90, complianceScore: 88, tags: ['性价比高', '大型会议'], latitude: 39.9060, longitude: 116.4650 },
  { id: 'h4', name: '北京亮马河希尔顿', brand: '希尔顿', starRating: 5, distance: '2.0km', heatScore: 82, rating: 4.5, price: '¥550', poi: '北京总部', roomCount: 350, potentialNights: 900, competitiveScore: 85, complianceScore: 92, tags: ['交通便利', '大堂休息区'], latitude: 39.9500, longitude: 116.4680, isReplacement: true, replacesHotel: '北京朝阳某酒店(履约62分)' },
  // 上海POI
  { id: 'h5', name: '上海浦东香格里拉', brand: '香格里拉', starRating: 5, distance: '0.8km', heatScore: 95, rating: 4.8, price: '¥680', poi: '上海分公司', roomCount: 375, potentialNights: 1100, competitiveScore: 91, complianceScore: 93, tags: ['江景', '陆家嘴核心'], latitude: 31.2380, longitude: 121.5100 },
  { id: 'h6', name: '上海外滩华尔道夫', brand: '希尔顿', starRating: 5, distance: '1.5km', heatScore: 92, rating: 4.9, price: '¥1,280', poi: '上海分公司', roomCount: 260, potentialNights: 600, competitiveScore: 86, complianceScore: 91, tags: ['外滩地标', '高端接待'], latitude: 31.2400, longitude: 121.4900 },
  { id: 'h7', name: '上海静安瑞吉酒店', brand: '万豪', starRating: 5, distance: '3.0km', heatScore: 88, rating: 4.7, price: '¥580', poi: '上海分公司', roomCount: 200, potentialNights: 850, competitiveScore: 89, complianceScore: 87, tags: ['静安核心', '性价比高'], latitude: 31.2290, longitude: 121.4500 },
  // 深圳POI
  { id: 'h8', name: '深圳南山希尔顿', brand: '希尔顿', starRating: 5, distance: '0.6km', heatScore: 90, rating: 4.6, price: '¥480', poi: '深圳研发中心', roomCount: 300, potentialNights: 950, competitiveScore: 88, complianceScore: 90, tags: ['科技园', '性价比'], latitude: 22.5370, longitude: 113.9450 },
  { id: 'h9', name: '深圳蛇口希尔顿南海', brand: '希尔顿', starRating: 5, distance: '2.5km', heatScore: 78, rating: 4.5, price: '¥420', poi: '深圳研发中心', roomCount: 250, potentialNights: 600, competitiveScore: 82, complianceScore: 85, tags: ['海景', '交通便利'], latitude: 22.4900, longitude: 113.9200, isReplacement: true, replacesHotel: '深圳某酒店(履约58分)' },
  // 广州POI
  { id: 'h10', name: '广州天河丽思卡尔顿', brand: '万豪', starRating: 5, distance: '0.3km', heatScore: 93, rating: 4.8, price: '¥720', poi: '广州办事处', roomCount: 350, potentialNights: 500, competitiveScore: 90, complianceScore: 94, tags: ['珠江新城', '高端'], latitude: 23.1300, longitude: 113.2660 },
  // 成都POI
  { id: 'h11', name: '成都太古里博舍', brand: '瑰丽', starRating: 5, distance: '4.0km', heatScore: 85, rating: 4.7, price: '¥650', poi: '成都分公司', roomCount: 100, potentialNights: 400, competitiveScore: 84, complianceScore: 88, tags: ['设计型', '文艺'], latitude: 30.6500, longitude: 104.0800 },
  { id: 'h12', name: '成都天府凯悦', brand: '凯悦', starRating: 5, distance: '1.0km', heatScore: 80, rating: 4.5, price: '¥450', poi: '成都分公司', roomCount: 280, potentialNights: 600, competitiveScore: 86, complianceScore: 90, tags: ['天府新区', '性价比'], latitude: 30.5750, longitude: 104.0680 },
];

const coverageGaps: CoverageGap[] = [
  { id: 'g1', poiName: '广州办事处', city: '广州', gapType: 'no-coverage', description: '3km范围内仅1家协议酒店，建议补充2-3家', suggestedCount: 3 },
  { id: 'g2', poiName: '深圳研发中心', city: '深圳', gapType: 'low-compliance', description: '当前协议酒店履约得分低于标准', currentHotel: '深圳某酒店', currentScore: 58, suggestedCount: 2 },
  { id: 'g3', poiName: '成都分公司', city: '成都', gapType: 'expiring', description: '2家协议酒店将于30天内到期', suggestedCount: 2 },
  { id: 'g4', poiName: '北京总部', city: '北京', gapType: 'low-compliance', description: '1家酒店LRA达成率持续低于70%', currentHotel: '北京朝阳某酒店', currentScore: 62, suggestedCount: 1 },
];

// ─── Page Component ───
export default function HotelRecommendation() {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedPOIs, setSelectedPOIs] = useState<string[]>(['poi-1', 'poi-2']);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('recommended');
  const [selectedHotelId, setSelectedHotelId] = useState<string | null>(null);
  const [selectedHotels, setSelectedHotels] = useState<RecommendedHotel[]>([]);

  const handleTogglePOI = useCallback((poiId: string) => {
    setSelectedPOIs(prev =>
      prev.includes(poiId) ? prev.filter(id => id !== poiId) : [...prev, poiId]
    );
  }, []);

  const filteredHotels = useMemo(() => {
    let hotels = allRecommendedHotels;

    // Filter by selected POIs
    if (selectedPOIs.length > 0) {
      const selectedPOINames = pois
        .filter(p => selectedPOIs.includes(p.id))
        .map(p => p.name);
      hotels = hotels.filter(h => selectedPOINames.includes(h.poi));
    }

    // Filter by search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      hotels = hotels.filter(h =>
        h.name.toLowerCase().includes(q) ||
        h.brand?.toLowerCase().includes(q) ||
        h.poi.toLowerCase().includes(q)
      );
    }

    return hotels;
  }, [selectedPOIs, searchQuery]);

  const replacementHotels = useMemo(
    () => filteredHotels.filter(h => h.isReplacement),
    [filteredHotels]
  );

  const handleAddToList = useCallback((hotel: RecommendedHotel) => {
    setSelectedHotels(prev => {
      if (prev.find(h => h.id === hotel.id)) {
        toast({ title: '已在清单中', description: `${hotel.name} 已添加过` });
        return prev;
      }
      toast({ title: '已加入清单', description: hotel.name });
      return [...prev, hotel];
    });
  }, []);

  const handleRemoveFromList = useCallback((hotelId: string) => {
    setSelectedHotels(prev => prev.filter(h => h.id !== hotelId));
  }, []);

  const handleSubmit = useCallback(() => {
    toast({
      title: '提交成功',
      description: `已将 ${selectedHotels.length} 家酒店添加到签约项目`,
    });
    setSelectedHotels([]);
  }, [selectedHotels]);

  // Summary stats
  const stats = useMemo(() => ({
    total: filteredHotels.length,
    highHeat: filteredHotels.filter(h => h.heatScore >= 90).length,
    replacements: replacementHotels.length,
    avgScore: filteredHotels.length
      ? Math.round(filteredHotels.reduce((s, h) => s + h.competitiveScore, 0) / filteredHotels.length)
      : 0,
  }), [filteredHotels, replacementHotels]);

  return (
    <>
      <AppLayout>
        <div className="space-y-5 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">签约酒店推荐</h1>
              <p className="text-muted-foreground text-sm">基于企业POI热力分析的智能酒店推荐引擎</p>
            </div>
            <div className="flex items-center gap-2">
              <ViewModeToggle mode={viewMode} onModeChange={setViewMode} />
            </div>
          </div>

          {/* POI Selector + Search + Filter Bar */}
          <Card>
            <CardContent className="pt-5 pb-4">
              <div className="flex items-center gap-3">
                <POISelector
                  pois={pois}
                  selectedPOIs={selectedPOIs}
                  onSelectPOI={handleTogglePOI}
                  onClearAll={() => setSelectedPOIs([])}
                />
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="搜索酒店名称、品牌..."
                    className="pl-9"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-1.5" />
                  星级
                </Button>
                <Button variant="outline" size="sm">
                  <SlidersHorizontal className="w-4 h-4 mr-1.5" />
                  排序
                </Button>
              </div>

              {/* Selected POI chips */}
              {selectedPOIs.length > 0 && (
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/50">
                  <span className="text-xs text-muted-foreground shrink-0">已选POI:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {pois
                      .filter(p => selectedPOIs.includes(p.id))
                      .map(poi => (
                        <Badge
                          key={poi.id}
                          variant="secondary"
                          className="text-xs cursor-pointer hover:bg-destructive/10 hover:text-destructive transition-colors"
                          onClick={() => handleTogglePOI(poi.id)}
                        >
                          <MapPin className="w-3 h-3 mr-1" />
                          {poi.name}
                          <span className="ml-1 text-muted-foreground">覆盖{poi.currentCoverage}%</span>
                        </Badge>
                      ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Stats Summary */}
          <div className="grid grid-cols-4 gap-4">
            <div className="stat-card flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-xl font-bold">{stats.total}</div>
                <div className="text-xs text-muted-foreground">推荐酒店</div>
              </div>
            </div>
            <div className="stat-card flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                <Flame className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <div className="text-xl font-bold">{stats.highHeat}</div>
                <div className="text-xs text-muted-foreground">高热度(≥90)</div>
              </div>
            </div>
            <div className="stat-card flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-success" />
              </div>
              <div>
                <div className="text-xl font-bold">{stats.replacements}</div>
                <div className="text-xs text-muted-foreground">替换推荐</div>
              </div>
            </div>
            <div className="stat-card flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-info/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-info" />
              </div>
              <div>
                <div className="text-xl font-bold">{stats.avgScore}</div>
                <div className="text-xs text-muted-foreground">平均竞争力</div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="grid grid-cols-12 gap-5">
            {/* Left: Hotels */}
            <div className="col-span-8">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
                <TabsList>
                  <TabsTrigger value="recommended">
                    智能推荐
                    <Badge variant="secondary" className="ml-1.5 text-[10px] px-1.5">{filteredHotels.length}</Badge>
                  </TabsTrigger>
                  <TabsTrigger value="replacement">
                    替换建议
                    <Badge variant="secondary" className="ml-1.5 text-[10px] px-1.5">{replacementHotels.length}</Badge>
                  </TabsTrigger>
                  <TabsTrigger value="history">历史合作</TabsTrigger>
                </TabsList>

                <TabsContent value="recommended">
                  {viewMode === 'list' ? (
                    <div className="grid grid-cols-2 gap-4">
                      {filteredHotels.map((hotel) => (
                        <RecommendedHotelCard
                          key={hotel.id}
                          hotel={hotel}
                          isSelected={selectedHotelId === hotel.id}
                          onAddToList={handleAddToList}
                          onViewDetail={(h) => setSelectedHotelId(h.id === selectedHotelId ? null : h.id)}
                        />
                      ))}
                      {filteredHotels.length === 0 && (
                        <div className="col-span-2 p-12 text-center">
                          <Search className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
                          <p className="text-sm text-muted-foreground">未找到匹配的酒店推荐</p>
                          <p className="text-xs text-muted-foreground mt-1">请调整POI选择或搜索条件</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <RecommendationMapView
                      hotels={filteredHotels}
                      pois={pois}
                      selectedPOIs={selectedPOIs}
                      selectedHotelId={selectedHotelId}
                      onSelectHotel={(h) => setSelectedHotelId(h.id)}
                    />
                  )}
                </TabsContent>

                <TabsContent value="replacement">
                  {viewMode === 'list' ? (
                    <div className="grid grid-cols-2 gap-4">
                      {replacementHotels.map((hotel) => (
                        <RecommendedHotelCard
                          key={hotel.id}
                          hotel={hotel}
                          isSelected={selectedHotelId === hotel.id}
                          onAddToList={handleAddToList}
                          onViewDetail={(h) => setSelectedHotelId(h.id === selectedHotelId ? null : h.id)}
                        />
                      ))}
                      {replacementHotels.length === 0 && (
                        <div className="col-span-2 p-12 text-center">
                          <ShieldAlert className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
                          <p className="text-sm text-muted-foreground">暂无替换建议</p>
                          <p className="text-xs text-muted-foreground mt-1">所有当前协议酒店履约表现良好</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <RecommendationMapView
                      hotels={replacementHotels}
                      pois={pois}
                      selectedPOIs={selectedPOIs}
                      selectedHotelId={selectedHotelId}
                      onSelectHotel={(h) => setSelectedHotelId(h.id)}
                    />
                  )}
                </TabsContent>

                <TabsContent value="history">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center p-8">
                        <Building2 className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
                        <p className="text-sm text-muted-foreground">历史合作酒店列表</p>
                        <p className="text-xs text-muted-foreground mt-1">显示过往协议期内合作过的酒店，可快速重新添加</p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Right: Coverage Gap Analysis */}
            <div className="col-span-4">
              <Card className="sticky top-6">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-warning" />
                    覆盖缺口分析
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    基于已选POI识别的覆盖不足区域
                  </p>
                </CardHeader>
                <CardContent>
                  <CoverageGapPanel
                    gaps={coverageGaps}
                    onViewSuggestions={(gap) => {
                      // Focus on the relevant POI
                      const poi = pois.find(p => p.name === gap.poiName);
                      if (poi && !selectedPOIs.includes(poi.id)) {
                        setSelectedPOIs(prev => [...prev, poi.id]);
                      }
                      setActiveTab('recommended');
                      toast({
                        title: `查看${gap.poiName}推荐`,
                        description: `已筛选 ${gap.suggestedCount} 个推荐酒店`,
                      });
                    }}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </AppLayout>

      {/* Floating selection cart */}
      <SelectedHotelList
        hotels={selectedHotels}
        onRemove={handleRemoveFromList}
        onSubmit={handleSubmit}
      />

      <RoleSwitcher />
    </>
  );
}
