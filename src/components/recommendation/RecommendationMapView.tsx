import { useEffect, useRef, useCallback, useState } from 'react';
import { DEFAULT_CENTER, DEFAULT_ZOOM } from '@/config/amap';
import { MapPin, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { RecommendedHotel } from './RecommendedHotelCard';
import type { POI } from './POISelector';

interface RecommendationMapViewProps {
  hotels: RecommendedHotel[];
  pois: POI[];
  selectedPOIs: string[];
  selectedHotelId?: string | null;
  onSelectHotel?: (hotel: RecommendedHotel) => void;
  showCircles?: boolean;
  circleRadius?: number;
  className?: string;
}

function createHotelMarker(hotel: RecommendedHotel, isActive: boolean): HTMLElement {
  const el = document.createElement('div');
  const heatColor = hotel.heatScore >= 90 ? '#ef4444' : hotel.heatScore >= 75 ? '#f59e0b' : '#3b82f6';
  el.style.cssText = `
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    background: ${hotel.isReplacement ? '#10b981' : heatColor};
    border-radius: 20px;
    color: white;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    transition: transform 0.2s;
    white-space: nowrap;
    border: 2px solid white;
    transform: ${isActive ? 'scale(1.25)' : 'scale(1)'};
    z-index: ${isActive ? '10' : '1'};
  `;
  el.innerHTML = `¥${hotel.price.replace(/[¥,]/g, '')}`;
  return el;
}

function createPOIMarker(poi: POI): HTMLElement {
  const el = document.createElement('div');
  el.style.cssText = `
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 6px 12px;
    background: #1e40af;
    border-radius: 8px;
    color: white;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 3px 10px rgba(30,64,175,0.4);
    white-space: nowrap;
    border: 2px solid white;
  `;
  el.innerHTML = `📍 ${poi.name}`;
  return el;
}

function createHotelInfoContent(hotel: RecommendedHotel): string {
  return `
    <div style="min-width:220px; padding: 4px;">
      <div style="font-weight:600; font-size:14px; margin-bottom:6px;">${hotel.name}</div>
      ${hotel.brand ? `<div style="font-size:11px; color:#888; margin-bottom:4px;">${hotel.brand}</div>` : ''}
      <div style="display:flex; gap:12px; font-size:12px; color:#666; margin-bottom:4px;">
        <span>⭐ ${hotel.rating}</span>
        <span>🔥 热度${hotel.heatScore}</span>
      </div>
      <div style="font-size:12px; color:#666; margin-bottom:2px;">📍 ${hotel.poi} · ${hotel.distance}</div>
      <div style="display:flex; gap:12px; font-size:12px; margin-top:6px;">
        <span style="color:#2563eb; font-weight:600;">均价 ${hotel.price}/晚</span>
        <span>预估 ${hotel.potentialNights} 间夜</span>
      </div>
      <div style="display:flex; gap:8px; font-size:11px; margin-top:4px;">
        <span>竞争力 ${hotel.competitiveScore}</span>
        <span>履约力 ${hotel.complianceScore}</span>
      </div>
      ${hotel.isReplacement ? `<div style="font-size:11px; color:#10b981; margin-top:6px;">✅ 替换推荐: ${hotel.replacesHotel || ''}</div>` : ''}
    </div>
  `;
}

export function RecommendationMapView({
  hotels,
  pois,
  selectedPOIs,
  selectedHotelId,
  onSelectHotel,
  showCircles = true,
  circleRadius = 3000,
  className,
}: RecommendationMapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<AMap.Map | null>(null);
  const markersRef = useRef<AMap.Marker[]>([]);
  const circlesRef = useRef<any[]>([]);
  const infoWindowRef = useRef<AMap.InfoWindow | null>(null);
  const [activeHotelId, setActiveHotelId] = useState<string | null>(selectedHotelId || null);
  const [radius, setRadius] = useState(circleRadius);

  const activePOIs = pois.filter(p => selectedPOIs.includes(p.id));

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;
    if (typeof window.AMap === 'undefined') {
      console.warn('AMap not loaded');
      return;
    }

    const map = new window.AMap.Map(mapContainer.current, {
      zoom: DEFAULT_ZOOM,
      center: DEFAULT_CENTER,
      viewMode: '2D',
      mapStyle: 'amap://styles/light',
    });

    map.addControl(new window.AMap.Scale());
    map.addControl(new window.AMap.ToolBar({ position: { top: '10px', right: '10px' } }));

    mapRef.current = map;

    return () => {
      map.destroy();
      mapRef.current = null;
    };
  }, []);

  // Update markers and circles
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear everything
    markersRef.current.forEach(m => map.remove(m));
    markersRef.current = [];
    circlesRef.current.forEach(c => map.remove(c));
    circlesRef.current = [];
    if (infoWindowRef.current) infoWindowRef.current.close();

    const infoWindow = new window.AMap.InfoWindow({
      isCustom: false,
      autoMove: true,
      closeWhenClickMap: true,
      offset: new window.AMap.Pixel(0, -20),
    });
    infoWindowRef.current = infoWindow;

    // Add POI markers and circles
    activePOIs.forEach((poi) => {
      const poiMarker = new window.AMap.Marker({
        position: [poi.longitude, poi.latitude],
        content: createPOIMarker(poi),
        offset: new window.AMap.Pixel(-40, -20),
        zIndex: 20,
      });
      map.add(poiMarker);
      markersRef.current.push(poiMarker);

      if (showCircles) {
        // 3km circle
        const circle3 = new (window.AMap as any).Circle({
          center: [poi.longitude, poi.latitude],
          radius: 3000,
          strokeColor: '#3b82f6',
          strokeWeight: 2,
          strokeOpacity: 0.6,
          fillColor: '#3b82f6',
          fillOpacity: 0.06,
          strokeStyle: 'dashed',
        });
        map.add(circle3);
        circlesRef.current.push(circle3);

        // 5km circle
        const circle5 = new (window.AMap as any).Circle({
          center: [poi.longitude, poi.latitude],
          radius: 5000,
          strokeColor: '#8b5cf6',
          strokeWeight: 1.5,
          strokeOpacity: 0.4,
          fillColor: '#8b5cf6',
          fillOpacity: 0.03,
          strokeStyle: 'dashed',
        });
        map.add(circle5);
        circlesRef.current.push(circle5);
      }
    });

    // Add hotel markers
    hotels.forEach((hotel) => {
      const content = createHotelMarker(hotel, activeHotelId === hotel.id);
      const marker = new window.AMap.Marker({
        position: [hotel.longitude, hotel.latitude],
        content,
        offset: new window.AMap.Pixel(-25, -15),
        extData: hotel,
        zIndex: activeHotelId === hotel.id ? 10 : 1,
      });

      marker.on('click', () => {
        setActiveHotelId(hotel.id);
        onSelectHotel?.(hotel);
        infoWindow.setContent(createHotelInfoContent(hotel));
        infoWindow.open(map, [hotel.longitude, hotel.latitude]);
      });

      map.add(marker);
      markersRef.current.push(marker);
    });

    // Fit view
    if (markersRef.current.length > 0) {
      map.setFitView(markersRef.current, false, [80, 80, 80, 80], 14);
    }
  }, [hotels, activePOIs, showCircles, activeHotelId, onSelectHotel]);

  // Sync selected hotel
  useEffect(() => {
    if (selectedHotelId !== activeHotelId) {
      setActiveHotelId(selectedHotelId || null);
      if (selectedHotelId) {
        const hotel = hotels.find(h => h.id === selectedHotelId);
        if (hotel && mapRef.current) {
          mapRef.current.setZoomAndCenter(14, [hotel.longitude, hotel.latitude], false, 600);
        }
      }
    }
  }, [selectedHotelId]);

  if (typeof window.AMap === 'undefined') {
    return (
      <div className={cn('flex items-center justify-center bg-muted/30 rounded-lg border border-dashed border-border p-12', className)}>
        <div className="text-center">
          <MapPin className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
          <p className="text-muted-foreground font-medium">地图加载中...</p>
          <p className="text-xs text-muted-foreground mt-1">请确认高德地图 API 已正确配置</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('relative rounded-lg border border-border overflow-hidden bg-background', className)} style={{ height: '600px' }}>
      <div ref={mapContainer} className="w-full h-full" />

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-background/95 backdrop-blur-sm rounded-lg border border-border px-3 py-2 shadow-md">
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-destructive" />
            <span>热度≥90</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-warning" />
            <span>热度≥75</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-primary" />
            <span>热度&lt;75</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-success" />
            <span>替换推荐</span>
          </div>
          <div className="flex items-center gap-1 border-l border-border pl-3">
            <span className="w-3 h-3 rounded-full border-2 border-dashed border-primary" />
            <span>3km</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full border-2 border-dashed" style={{ borderColor: '#8b5cf6' }} />
            <span>5km</span>
          </div>
        </div>
      </div>
    </div>
  );
}
