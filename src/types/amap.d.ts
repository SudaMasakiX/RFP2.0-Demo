// Type declarations for AMap Web JS API 2.0
declare namespace AMap {
  class Map {
    constructor(container: string | HTMLElement, opts?: MapOptions);
    setCenter(center: [number, number]): void;
    setZoom(zoom: number): void;
    setZoomAndCenter(zoom: number, center: [number, number], immediately?: boolean, duration?: number): void;
    panTo(position: [number, number]): void;
    setFitView(overlays?: any[], immediately?: boolean, avoid?: number[], maxZoom?: number): void;
    add(overlay: any | any[]): void;
    remove(overlay: any | any[]): void;
    clearMap(): void;
    destroy(): void;
    on(event: string, handler: (...args: any[]) => void): void;
    off(event: string, handler: (...args: any[]) => void): void;
    getZoom(): number;
    getCenter(): LngLat;
    addControl(control: any): void;
  }

  interface MapOptions {
    zoom?: number;
    center?: [number, number];
    viewMode?: '2D' | '3D';
    mapStyle?: string;
    features?: string[];
    layers?: any[];
    zooms?: [number, number];
    pitch?: number;
    rotation?: number;
  }

  class Marker {
    constructor(opts?: MarkerOptions);
    setPosition(position: [number, number]): void;
    getPosition(): LngLat;
    setContent(content: string | HTMLElement): void;
    setMap(map: Map | null): void;
    on(event: string, handler: (...args: any[]) => void): void;
    off(event: string, handler: (...args: any[]) => void): void;
    setExtData(data: any): void;
    getExtData(): any;
    setOffset(offset: Pixel): void;
    remove(): void;
  }

  interface MarkerOptions {
    position?: [number, number];
    content?: string | HTMLElement;
    icon?: string | Icon;
    offset?: Pixel;
    map?: Map;
    extData?: any;
    zIndex?: number;
    anchor?: string;
  }

  class InfoWindow {
    constructor(opts?: InfoWindowOptions);
    open(map: Map, position: [number, number]): void;
    close(): void;
    setContent(content: string | HTMLElement): void;
    on(event: string, handler: (...args: any[]) => void): void;
  }

  interface InfoWindowOptions {
    content?: string | HTMLElement;
    offset?: Pixel;
    isCustom?: boolean;
    autoMove?: boolean;
    closeWhenClickMap?: boolean;
    anchor?: string;
  }

  class Icon {
    constructor(opts?: IconOptions);
  }

  interface IconOptions {
    size?: Size;
    image?: string;
    imageSize?: Size;
    imageOffset?: Pixel;
  }

  class Pixel {
    constructor(x: number, y: number);
  }

  class Size {
    constructor(width: number, height: number);
  }

  class LngLat {
    constructor(lng: number, lat: number);
    getLng(): number;
    getLat(): number;
    offset(w: number, s: number): LngLat;
  }

  class Circle {
    constructor(opts?: CircleOptions);
    setCenter(center: [number, number]): void;
    setRadius(radius: number): void;
    setMap(map: Map | null): void;
    on(event: string, handler: (...args: any[]) => void): void;
  }

  interface CircleOptions {
    center?: [number, number];
    radius?: number;
    strokeColor?: string;
    strokeWeight?: number;
    strokeOpacity?: number;
    fillColor?: string;
    fillOpacity?: number;
    strokeStyle?: string;
    map?: Map;
  }

  class Scale {
    constructor(opts?: any);
  }

  class ToolBar {
    constructor(opts?: any);
  }
}

interface Window {
  AMap: typeof AMap;
  _AMapSecurityConfig?: {
    securityJsCode: string;
  };
}
