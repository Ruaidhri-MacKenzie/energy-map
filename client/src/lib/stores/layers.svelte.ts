import { fetchLayers, fetchFeatures, type Layer } from '$lib/utils/api';
import { gbeStore } from '$lib/stores/gbe.svelte';
import { FALLBACK_GBE_PROJECTS } from '$lib/utils/gbeData';
import type { GeoJSON, Map as LeafletMap, LayerGroup } from 'leaflet';

export const GBE_LAYER_ID = 999;

export const GBE_PROJECTS_LAYER: Layer = {
  id: GBE_LAYER_ID,
  name: 'GBE Confirmed Projects & HQ',
  description: 'Strategic anchor investments, pioneer demonstrator projects, and National Headquarters in Aberdeen.',
  type: 'point',
  style_config: {
    color: '#00d26a',
    fillColor: '#00d26a',
    radius: 9,
    weight: 2
  },
  visible: true,
  created_at: new Date().toISOString()
};

interface LayerState {
  layers: Layer[];
  activeLayers: Set<number>;
  layerObjects: Map<number, GeoJSON>;
  loading: boolean;
  error: string | null;
}

const state: LayerState = $state({
  layers: [GBE_PROJECTS_LAYER],
  activeLayers: new Set([GBE_LAYER_ID]),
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
    const fetched = await fetchLayers();
    const cleaned = fetched.filter(l => l.id !== GBE_LAYER_ID);
    state.layers = [GBE_PROJECTS_LAYER, ...cleaned];
    state.activeLayers.add(GBE_LAYER_ID);
  } catch (e) {
    state.error = e instanceof Error ? e.message : 'Failed to load layers';
    state.layers = [GBE_PROJECTS_LAYER];
    state.activeLayers.add(GBE_LAYER_ID);
  } finally {
    state.loading = false;
  }
}

// In-memory feature cache for 0ms instant layer toggling
const featureCache = new Map<number, any>();

export async function preloadAllLayers() {
  for (const layer of state.layers) {
    if (layer.id === GBE_LAYER_ID || featureCache.has(layer.id)) continue;
    fetchFeatures(layer.id)
      .then(data => featureCache.set(layer.id, data))
      .catch(() => {});
  }
}

// Atomic set tracking in-flight layer fetches to prevent duplicate layer instantiation
const inFlightRequests = new Set<number>();

// Shared SVG renderer with patched update logic to eliminate pan ghosting
let sharedSvgRenderer: import('leaflet').SVG | null = null;

function getSharedSvgRenderer(map: LeafletMap, L: typeof import('leaflet')) {
  if (!sharedSvgRenderer) {
    sharedSvgRenderer = L.svg({ padding: 2.0 });
    
    const rendererAny = sharedSvgRenderer as any;
    const originalUpdate = rendererAny._update;
    rendererAny._update = function() {
      if (this._map && this._bounds && this._zoom === this._map.getZoom()) {
        const mapSize = this._map.getSize();
        const mapMin = this._map.containerPointToLayerPoint([0, 0]);
        const mapMax = mapMin.add(mapSize);
        const mapBounds = (L as any).bounds(mapMin, mapMax);
        
        const safeMargin = mapSize.multiplyBy(0.5);
        const safeBounds = (L as any).bounds(
          this._bounds.min.add(safeMargin),
          this._bounds.max.subtract(safeMargin)
        );
        
        if (safeBounds.contains(mapBounds)) {
          return;
        }
      }
      
      originalUpdate.call(this);
    };

    sharedSvgRenderer.addTo(map);
  }
  return sharedSvgRenderer;
}

let gbeMarkerGroup: LayerGroup | null = null;

export function renderGbeMarkers(
  map: LeafletMap,
  L: typeof import('leaflet'),
  onFeatureClick?: (feature: GeoJSON.Feature, latlng: import('leaflet').LatLng) => void
) {
  if (gbeMarkerGroup && map.hasLayer(gbeMarkerGroup)) {
    map.removeLayer(gbeMarkerGroup);
  }

  const markerGroup = L.layerGroup();
  const projects = gbeStore.projects && gbeStore.projects.length > 0 ? gbeStore.projects : FALLBACK_GBE_PROJECTS;

  for (const proj of projects) {
    const isHq = proj.slug === 'gbe-hq-aberdeen';
    const iconHtml = `
      <div class="gbe-pin-beacon ${isHq ? 'hq' : ''}">
        <div class="gbe-pin-pulse"></div>
        <div class="gbe-pin-core"></div>
      </div>
    `;

    const customIcon = L.divIcon({
      html: iconHtml,
      className: 'gbe-custom-pin',
      iconSize: isHq ? [44, 44] : [32, 32],
      iconAnchor: isHq ? [22, 22] : [16, 16]
    });

    const marker = L.marker([proj.lat, proj.lng], { icon: customIcon });

    const featureObj: GeoJSON.Feature = {
      type: 'Feature',
      id: proj.id,
      geometry: {
        type: 'Point',
        coordinates: [proj.lng, proj.lat]
      },
      properties: {
        ...proj
      }
    };

    marker.on('click', (e: any) => {
      onFeatureClick?.(featureObj, e.latlng);
      gbeStore.selectProject(proj);
    });

    markerGroup.addLayer(marker);
  }

  markerGroup.addTo(map);
  gbeMarkerGroup = markerGroup;
  return markerGroup;
}

export async function showLayer(
  layerId: number,
  map: LeafletMap,
  L: typeof import('leaflet'),
  onFeatureClick?: (feature: GeoJSON.Feature, latlng: import('leaflet').LatLng) => void
) {
  // 1. Handle GBE Projects Layer
  if (layerId === GBE_LAYER_ID) {
    if (!gbeMarkerGroup || !map.hasLayer(gbeMarkerGroup)) {
      renderGbeMarkers(map, L, onFeatureClick);
    }
    state.activeLayers.add(GBE_LAYER_ID);
    return;
  }

  // 2. Prevent duplicate execution
  if (state.activeLayers.has(layerId) || inFlightRequests.has(layerId)) return;

  // 3. If layer already built in memory, simply re-add to map (0ms instant)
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
    let geojsonData = featureCache.get(layerId);
    if (!geojsonData) {
      geojsonData = await fetchFeatures(layerId);
      featureCache.set(layerId, geojsonData);
    }
    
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
          if (target.setStyle) {
            target.setStyle({
              weight: ((style.weight as number) || 2) + 2,
              fillOpacity: 1,
            });
          }
        },
        mouseout: (e: import('leaflet').LeafletMouseEvent) => {
          const target = e.target as any;
          if (geojsonLayer) {
            geojsonLayer.resetStyle(target);
          }
        },
      });
    };

    if (layer.type === 'point') {
      const radius = (style.radius as number) || 6;
      const fillColor = (style.fillColor as string) || '#3b82f6';
      const color = (style.color as string) || '#2563eb';
      const weight = (style.weight as number) || 1.5;
      const fillOpacity = (style.fillOpacity as number) || 0.85;

      geojsonLayer = L.geoJSON(geojsonData, {
        renderer,
        onEachFeature,
        pointToLayer: (_feature: any, latlng: any) => {
          return L.circleMarker(latlng, {
            renderer,
            radius,
            fillColor,
            color,
            weight,
            fillOpacity,
            opacity: 1
          });
        }
      } as any);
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
  if (layerId === GBE_LAYER_ID) {
    if (gbeMarkerGroup && map.hasLayer(gbeMarkerGroup)) {
      map.removeLayer(gbeMarkerGroup);
    }
    state.activeLayers.delete(GBE_LAYER_ID);
    return;
  }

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
