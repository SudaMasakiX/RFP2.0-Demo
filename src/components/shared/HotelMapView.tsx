import { useEffect, useRef, useState, useCallback } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { MAPBOX_ACCESS_TOKEN, MAP_STYLE, DEFAULT_CENTER, DEFAULT_ZOOM } from '@/config/mapbox';
import { Badge } from '@/components/ui/badge';
import { Building2, Star, MapPin, Phone, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface MapHotel {
  id: string;
  hotelName: string;
  hotelGroup?: string;
  city: string;
  district: string;
  starRating: number;
  roomCount: number;
  latitude?: number;
  longitude?: number;
  status?: string;
  riskTags?: string[];
  contactName?: string;
  contactPhone?: string;
  lastYearNights?: number;
}

interface HotelMapViewProps {
  hotels: MapHotel[];
  selectedHotelId?: string | null;
  onSelectHotel?: (hotel: MapHotel) => void;
  className?: string;
  showList?: boolean;
}

const statusColors: Record<string, string> = {
  passed: '#10b981',
  risk: '#f59e0b',
  blocked: '#ef4444',
  pending: '#3b82f6',
  rejected: '#6b7280',
};

function HotelListCard({ hotel, isSelected, onClick }: { 
  hotel: MapHotel; 
  isSelected: boolean; 
  onClick: () => void;
}) {
  return (
    <div
      className={cn(
        'p-3 border rounded-lg cursor-pointer transition-all hover:shadow-md',
        isSelected 
          ? 'border-primary bg-primary/5 shadow-md ring-1 ring-primary/20' 
          : 'border-border hover:border-primary/30'
      )}
      onClick={onClick}
    >
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center shrink-0">
          <Building2 className="w-6 h-6 text-muted-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-sm truncate">{hotel.hotelName}</h4>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
            {hotel.hotelGroup && <span>{hotel.hotelGroup}</span>}
            <span className="flex items-center gap-0.5">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              {hotel.starRating}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
            <MapPin className="w-3 h-3" />
            {hotel.city} · {hotel.district}
          </div>
          {hotel.lastYearNights && (
            <div className="text-xs text-muted-foreground mt-1">
              去年间夜: {hotel.lastYearNights}
            </div>
          )}
        </div>
      </div>
      {hotel.riskTags && hotel.riskTags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {hotel.riskTags.map((tag, idx) => (
            <Badge key={idx} variant="outline" className="text-xs text-amber-700 border-amber-200 bg-amber-50">
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}

function HotelPopupContent({ hotel }: { hotel: MapHotel }) {
  return (
    <div className="min-w-[220px]">
      <div className="font-semibold text-sm mb-1">{hotel.hotelName}</div>
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
        <span className="flex items-center gap-0.5">
          <span>⭐</span> {hotel.starRating}星
        </span>
        <span>{hotel.roomCount}间房</span>
      </div>
      <div className="text-xs text-gray-500 mb-1">
        📍 {hotel.city} · {hotel.district}
      </div>
      {hotel.hotelGroup && (
        <div className="text-xs text-gray-500 mb-1">🏨 {hotel.hotelGroup}</div>
      )}
      {hotel.contactName && (
        <div className="text-xs text-gray-500">
          👤 {hotel.contactName} {hotel.contactPhone || ''}
        </div>
      )}
      {hotel.lastYearNights && (
        <div className="text-xs text-gray-500 mt-1">
          去年间夜: {hotel.lastYearNights}晚
        </div>
      )}
    </div>
  );
}

export function HotelMapView({ 
  hotels, 
  selectedHotelId, 
  onSelectHotel,
  className,
  showList = true,
}: HotelMapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const popupRef = useRef<mapboxgl.Popup | null>(null);
  const [activeHotelId, setActiveHotelId] = useState<string | null>(selectedHotelId || null);

  const hotelsWithCoords = hotels.filter(h => h.latitude && h.longitude);

  const handleSelectHotel = useCallback((hotel: MapHotel) => {
    setActiveHotelId(hotel.id);
    onSelectHotel?.(hotel);

    if (mapRef.current && hotel.latitude && hotel.longitude) {
      mapRef.current.flyTo({
        center: [hotel.longitude, hotel.latitude],
        zoom: 14,
        duration: 800,
      });
    }
  }, [onSelectHotel]);

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;

    mapboxgl.accessToken = MAPBOX_ACCESS_TOKEN;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: MAP_STYLE,
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
    });

    map.addControl(new mapboxgl.NavigationControl(), 'top-right');
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Add/update markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear existing markers
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    if (hotelsWithCoords.length === 0) return;

    // Add markers
    hotelsWithCoords.forEach((hotel) => {
      const color = statusColors[hotel.status || 'passed'] || '#10b981';
      
      // Create custom marker element
      const el = document.createElement('div');
      el.className = 'hotel-map-marker';
      el.style.cssText = `
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        background: ${color};
        border-radius: 20px;
        color: white;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        transition: transform 0.2s, box-shadow 0.2s;
        white-space: nowrap;
        border: 2px solid white;
      `;
      el.innerHTML = `${hotel.starRating}.0`;
      
      el.addEventListener('mouseenter', () => {
        el.style.transform = 'scale(1.15)';
        el.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
        el.style.zIndex = '10';
      });
      el.addEventListener('mouseleave', () => {
        if (activeHotelId !== hotel.id) {
          el.style.transform = 'scale(1)';
          el.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
          el.style.zIndex = '1';
        }
      });

      const popup = new mapboxgl.Popup({
        offset: 25,
        closeButton: true,
        closeOnClick: false,
        maxWidth: '280px',
      });

      const popupContent = document.createElement('div');
      popupContent.innerHTML = `
        <div style="min-width:200px; padding: 4px;">
          <div style="font-weight:600; font-size:14px; margin-bottom:4px;">${hotel.hotelName}</div>
          <div style="font-size:12px; color:#666; margin-bottom:4px;">
            ⭐ ${hotel.starRating}星 · ${hotel.roomCount}间房
          </div>
          <div style="font-size:12px; color:#666; margin-bottom:2px;">
            📍 ${hotel.city} · ${hotel.district}
          </div>
          ${hotel.hotelGroup ? `<div style="font-size:12px; color:#666;">🏨 ${hotel.hotelGroup}</div>` : ''}
          ${hotel.contactName ? `<div style="font-size:12px; color:#666; margin-top:4px;">👤 ${hotel.contactName} ${hotel.contactPhone || ''}</div>` : ''}
          ${hotel.lastYearNights ? `<div style="font-size:12px; color:#666; margin-top:2px;">去年间夜: ${hotel.lastYearNights}晚</div>` : ''}
        </div>
      `;
      popup.setDOMContent(popupContent);

      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat([hotel.longitude!, hotel.latitude!])
        .setPopup(popup)
        .addTo(map);

      el.addEventListener('click', () => {
        setActiveHotelId(hotel.id);
        onSelectHotel?.(hotel);
      });

      markersRef.current.push(marker);
    });

    // Fit bounds to show all markers
    if (hotelsWithCoords.length > 1) {
      const bounds = new mapboxgl.LngLatBounds();
      hotelsWithCoords.forEach(h => {
        bounds.extend([h.longitude!, h.latitude!]);
      });
      map.fitBounds(bounds, { padding: 60, maxZoom: 13, duration: 500 });
    } else if (hotelsWithCoords.length === 1) {
      map.flyTo({
        center: [hotelsWithCoords[0].longitude!, hotelsWithCoords[0].latitude!],
        zoom: 13,
        duration: 500,
      });
    }
  }, [hotelsWithCoords, onSelectHotel]);

  // Highlight active marker
  useEffect(() => {
    markersRef.current.forEach((marker, idx) => {
      const hotel = hotelsWithCoords[idx];
      if (!hotel) return;
      const el = marker.getElement();
      if (hotel.id === activeHotelId) {
        el.style.transform = 'scale(1.2)';
        el.style.boxShadow = '0 4px 16px rgba(0,0,0,0.35)';
        el.style.zIndex = '10';
      } else {
        el.style.transform = 'scale(1)';
        el.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
        el.style.zIndex = '1';
      }
    });
  }, [activeHotelId, hotelsWithCoords]);

  if (hotelsWithCoords.length === 0) {
    return (
      <div className={cn('flex items-center justify-center bg-muted/30 rounded-lg border border-dashed border-border p-12', className)}>
        <div className="text-center">
          <MapPin className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
          <p className="text-muted-foreground font-medium">暂无坐标数据</p>
          <p className="text-xs text-muted-foreground mt-1">酒店需要有经纬度信息才能在地图上显示</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex rounded-lg border border-border overflow-hidden bg-background', className)} style={{ height: '600px' }}>
      {/* Left: Hotel List */}
      {showList && (
        <div className="w-80 border-r border-border flex flex-col shrink-0">
          <div className="px-3 py-2 border-b border-border bg-muted/30">
            <span className="text-sm font-medium">{hotelsWithCoords.length} 家酒店</span>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {hotelsWithCoords.map((hotel) => (
              <HotelListCard
                key={hotel.id}
                hotel={hotel}
                isSelected={activeHotelId === hotel.id}
                onClick={() => handleSelectHotel(hotel)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Right: Map */}
      <div className="flex-1 relative">
        <div ref={mapContainer} className="w-full h-full" />
        
        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 bg-background/95 backdrop-blur-sm rounded-lg border border-border px-3 py-2 shadow-md">
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full" style={{ background: '#10b981' }} />
              <span>通过</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full" style={{ background: '#f59e0b' }} />
              <span>风险</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full" style={{ background: '#ef4444' }} />
              <span>拦截</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full" style={{ background: '#3b82f6' }} />
              <span>待补齐</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
