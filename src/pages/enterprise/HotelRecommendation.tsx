import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { 
  MapPin, 
  Search, 
  Filter,
  Building2,
  Flame,
  Star,
  Plus,
  Map
} from 'lucide-react';

const recommendedHotels = [
  { id: '1', name: '上海浦东香格里拉', distance: '0.8km', heatScore: 95, rating: 4.8, price: '¥680', poi: '陆家嘴金融中心' },
  { id: '2', name: '上海外滩华尔道夫', distance: '1.2km', heatScore: 92, rating: 4.9, price: '¥1,280', poi: '外滩金融中心' },
  { id: '3', name: '上海静安瑞吉酒店', distance: '1.5km', heatScore: 88, rating: 4.7, price: '¥580', poi: '静安寺商圈' },
  { id: '4', name: '上海新天地朗廷', distance: '2.0km', heatScore: 85, rating: 4.6, price: '¥520', poi: '新天地商圈' },
];

export default function HotelRecommendation() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">签约酒店推荐</h1>
              <p className="text-muted-foreground">基于POI热力分析的智能酒店推荐</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <Map className="w-4 h-4 mr-2" />
                热力地图
              </Button>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                批量添加
              </Button>
            </div>
          </div>

          {/* 搜索与筛选 */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="搜索酒店名称、地址..." className="pl-9" />
                </div>
                <Button variant="outline">
                  <MapPin className="w-4 h-4 mr-2" />
                  选择POI
                </Button>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  更多筛选
                </Button>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="recommended" className="space-y-4">
            <TabsList>
              <TabsTrigger value="recommended">智能推荐</TabsTrigger>
              <TabsTrigger value="nearby">附近酒店</TabsTrigger>
              <TabsTrigger value="history">历史合作</TabsTrigger>
            </TabsList>

            <TabsContent value="recommended">
              <div className="grid grid-cols-2 gap-4">
                {recommendedHotels.map((hotel) => (
                  <Card key={hotel.id} className="hover:border-primary/50 transition-colors">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                            <Building2 className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="font-medium">{hotel.name}</p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                              <MapPin className="w-3 h-3" />
                              <span>{hotel.poi}</span>
                              <span>·</span>
                              <span>{hotel.distance}</span>
                            </div>
                          </div>
                        </div>
                        <Badge className="bg-orange-100 text-orange-700">
                          <Flame className="w-3 h-3 mr-1" />
                          {hotel.heatScore}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                            {hotel.rating}
                          </span>
                          <span className="font-medium text-primary">{hotel.price}/晚</span>
                        </div>
                        <Button size="sm">
                          <Plus className="w-4 h-4 mr-1" />
                          加入清单
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="nearby">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">显示附近酒店列表...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">显示历史合作酒店...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
