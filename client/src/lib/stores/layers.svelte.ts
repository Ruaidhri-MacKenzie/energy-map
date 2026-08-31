import { fetchLayers, fetchFeatures, type Layer } from '$lib/utils/api';
import type { GeoJSON, Map as LeafletMap } from 'leaflet';

interface LayerState {
  layers: Layer[];
  activeLayers: Set<number>;
  layerObjects: Map<number, GeoJSON>;
  loading: boolean;
  error: string | null;
}

const state: LayerState = $state({
  layers: [],
  activeLayers: new Set(),
  layerObjects: new Map(),
  loading: false,
  error: null,
});

export function getLayerState() {
  return state;
}

export async function loadLayers() {
  state.loading = true;
  state.error = null;
  try {
    state.layers = await fetchLayers();
  } catch (e) {
    state.error = e instanceof Error ? e.message : 'Failed to load layers';
  } finally {
    state.loading = false;
  }
}

// Atomic set tracking in-flight layer fetches to prevent duplicate layer instantiation
const inFlightRequests = new Set<number>();

// Shared SVG renderer with patched update logic to eliminate pan ghosting
let sharedSvgRenderer: import('leaflet').SVG | null = null;

function getSharedSvgRenderer(map: LeafletMap, L: typeof import('leaflet')) {
  if (!sharedSvgRenderer) {
    // 2.0 padding = SVG is 5x5 screen sizes (plenty of room to pan without hitting the edge)
    sharedSvgRenderer = L.svg({ padding: 2.0 });
    
    // Monkey-patch _update to prevent Leaflet from resetting the SVG position on every pan release
    const rendererAny = sharedSvgRenderer as any;
    const originalUpdate = rendererAny._update;
    rendererAny._update = function() {
      if (this._map && this._bounds && this._zoom === this._map.getZoom()) {
        const mapSize = this._map.getSize();
        const mapMin = this._map.containerPointToLayerPoint([0, 0]);
        const mapMax = mapMin.add(mapSize);
        const mapBounds = (L as any).bounds(mapMin, mapMax);
        
        // Define a safe zone inside the SVG (e.g., 0.5 screen widths from the edge)
        const safeMargin = mapSize.multiplyBy(0.5);
        const safeBounds = (L as any).bounds(
            this._bounds.min.add(safeMargin),
            this._bounds.max.subtract(safeMargin)
        );
        
        // If the current screen is safely inside the SVG bounds, skip the reposition/redraw!
        if (safeBounds.contains(mapBounds)) {
            return; // Eliminates the 1-frame position delta ghosting on pan release
        }
      }
      
      originalUpdate.call(this);
    };

    sharedSvgRenderer.addTo(map);
  }
  return sharedSvgRenderer;
}

export async function showLayer(
  layerId: number,
  map: LeafletMap,
  L: typeof import('leaflet'),
  onFeatureClick?: (feature: GeoJSON.Feature, latlng: import('leaflet').LatLng) => void
) {
  // If already active or currently being loaded, prevent duplicate execution
  if (state.activeLayers.has(layerId) || inFlightRequests.has(layerId)) return;

  // If layer already built in memory, simply ensure it's on the map
  const existingLayer = state.layerObjects.get(layerId);
  if (existingLayer) {
    if (!map.hasLayer(existingLayer)) {
      existingLayer.addTo(map);
    }
    state.activeLayers.add(layerId);
    return;
  }

  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;

  inFlightRequests.add(layerId);

  try {
    const geojsonData = await fetchFeatures(layerId);
    
    // Double check state after async fetch
    if (state.activeLayers.has(layerId) || state.layerObjects.has(layerId)) {
      return;
    }

    const style = layer.style_config || {};
    const renderer = getSharedSvgRenderer(map, L);
    let geojsonLayer: L.GeoJSON;

    const onEachFeature = (feature: GeoJSON.Feature, featureLayer: import('leaflet').Layer) => {
      featureLayer.on({
        click: (e: import('leaflet').LeafletMouseEvent) => {
          onFeatureClick?.(feature, e.latlng);
        },
        mouseover: (e: import('leaflet').LeafletMouseEvent) => {
          const target = e.target as any;
          if (layer.type !== 'point' && target.setStyle) {
            target.setStyle({
              weight: ((style.weight as number) || 2) + 2,
              fillOpacity: Math.min(((style.fillOpacity as number) || 0.5) + 0.2, 1),
            });
          }
        },
        mouseout: (e: import('leaflet').LeafletMouseEvent) => {
          const target = e.target as any;
          if (layer.type !== 'point' && geojsonLayer) {
            geojsonLayer.resetStyle(target);
          }
        },
      });
    };

    if (layer.type === 'point') {
      geojsonLayer = L.geoJSON(geojsonData, {
        onEachFeature,
        pointToLayer: (_feature, latlng) => {
          const radius = (style.radius as number) || 7;
          const diameter = radius * 2;
          const fillColor = (style.fillColor as string) || '#3b82f6';
          const color = (style.color as string) || '#2563eb';
          const weight = (style.weight as number) || 1.5;
          const fillOpacity = (style.fillOpacity as number) || 0.85;

          const html = `<div style="
            width: ${diameter}px;
            height: ${diameter}px;
            background-color: ${fillColor};
            border: ${weight}px solid ${color};
            border-radius: 50%;
            opacity: ${fillOpacity};
            box-sizing: border-box;
            transition: all 0.2s ease;
            box-shadow: 0 1px 3px rgba(0,0,0,0.3);
          " onmouseover="this.style.transform='scale(1.3)'; this.style.borderWidth='${weight + 1}px';" 
             onmouseout="this.style.transform='scale(1)'; this.style.borderWidth='${weight}px';"></div>`;

          const icon = L.divIcon({
            html,
            className: 'custom-point-icon',
            iconSize: [diameter, diameter],
            iconAnchor: [radius, radius]
          });

          return L.marker(latlng, { icon });
        },
      });
    } else {
      geojsonLayer = L.geoJSON(geojsonData, {
        renderer,
        onEachFeature,
        style: () => ({
          renderer,
          color: (style.color as string) || '#3b82f6',
          weight: (style.weight as number) || 2,
          opacity: (style.opacity as number) || 1,
          fillColor: (style.fillColor as string) || '#3b82f6',
          fillOpacity: (style.fillOpacity as number) || 0.3,
          dashArray: (style.dashArray as string) || undefined,
        }),
      } as any);
    }

    geojsonLayer.addTo(map);
    state.layerObjects.set(layerId, geojsonLayer);
    state.activeLayers.add(layerId);
  } catch (e) {
    console.error(`Failed to load layer ${layerId}:`, e);
  } finally {
    inFlightRequests.delete(layerId);
  }
}

export function hideLayer(layerId: number, map: LeafletMap) {
  const layerObj = state.layerObjects.get(layerId);
  if (layerObj && map.hasLayer(layerObj)) {
    map.removeLayer(layerObj);
  }
  state.activeLayers.delete(layerId);
}

export async function toggleLayer(
  layerId: number, 
  map: LeafletMap, 
  L: typeof import('leaflet'),
  onFeatureClick?: (feature: GeoJSON.Feature, latlng: import('leaflet').LatLng) => void
) {
  if (state.activeLayers.has(layerId)) {
    hideLayer(layerId, map);
  } else {
    await showLayer(layerId, map, L, onFeatureClick);
  }
}

export function isLayerActive(layerId: number): boolean {
  return state.activeLayers.has(layerId);
}
