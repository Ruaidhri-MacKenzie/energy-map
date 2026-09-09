const CARTO_KEY = import.meta.env.VITE_CARTO_API_KEY;

export interface BasemapOption {
  id: string;
  name: string;
  description: string;
  url: string;
  attribution: string;
  maxZoom: number;
  maxNativeZoom?: number;
  subdomains?: string[];
  background: string;
  icon: string;
}

export const BASEMAPS: Record<string, BasemapOption> = {
  dark: {
    id: 'dark',
    name: 'Dark',
    description: 'Dark theme basemap highlighting illuminated energy assets',
    url: CARTO_KEY
      ? `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png?api_key=${CARTO_KEY}`
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: CARTO_KEY
      ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      : '&copy; <a href="https://www.esri.com/">Esri</a>',
    maxZoom: 19,
    maxNativeZoom: CARTO_KEY ? 19 : 16,
    subdomains: CARTO_KEY ? ['a', 'b', 'c', 'd'] : [],
    background: '#12161a',
    icon: 'dark',
  },
  light: {
    id: 'light',
    name: 'Light',
    description: 'Light minimalist basemap for high-contrast data visualisation',
    url: CARTO_KEY
      ? `https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png?api_key=${CARTO_KEY}`
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: CARTO_KEY
      ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      : '&copy; <a href="https://www.esri.com/">Esri</a>',
    maxZoom: 19,
    maxNativeZoom: CARTO_KEY ? 19 : 16,
    subdomains: CARTO_KEY ? ['a', 'b', 'c', 'd'] : [],
    background: '#eaeaea',
    icon: 'light',
  },
  osm: {
    id: 'osm',
    name: 'Standard',
    description: 'Detailed roads, towns, and terrain features with English labels',
    url: CARTO_KEY
      ? `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?api_key=${CARTO_KEY}`
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: CARTO_KEY
      ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      : '&copy; <a href="https://www.esri.com/">Esri</a>',
    maxZoom: 19,
    maxNativeZoom: 19,
    subdomains: CARTO_KEY ? ['a', 'b', 'c', 'd'] : [],
    background: '#e5e3df',
    icon: 'street',
  },
  satellite: {
    id: 'satellite',
    name: 'Satellite',
    description: 'High-resolution satellite imagery from space',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    maxZoom: 19,
    maxNativeZoom: 18,
    background: '#1a2218',
    icon: 'satellite',
  },
  topo: {
    id: 'topo',
    name: 'Topographic',
    description: 'Elevation contours and physical terrain relief',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, SRTM | Style: &copy; OpenTopoMap',
    maxZoom: 17,
    maxNativeZoom: 17,
    background: '#e0dfdb',
    icon: 'terrain',
  },
};

export const BASEMAP_LIST = Object.values(BASEMAPS);
