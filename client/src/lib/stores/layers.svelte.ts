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

// Shared Canvas renderer instance per map to ensure all vector points render on a single surface
let sharedRenderer: import('leaflet').Canvas | null = null;

function getSharedRenderer(map: LeafletMap, L: typeof import('leaflet')) {
  if (!sharedRenderer) {
    sharedRenderer = L.canvas({ padding: 0.5 });
    sharedRenderer.addTo(map);
  }
  return sharedRenderer;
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
    const renderer = getSharedRenderer(map, L);

    let geojsonLayer: L.GeoJSON;

    const onEachFeature = (feature: GeoJSON.Feature, featureLayer: import('leaflet').Layer) => {
      featureLayer.on({
        click: (e: import('leaflet').LeafletMouseEvent) => {
          onFeatureClick?.(feature, e.latlng);
        },
        mouseover: (e: import('leaflet').LeafletMouseEvent) => {
          const target = e.target as any;
          if (layer.type === 'point') {
            target.setStyle({
              radius: ((style.radius as number) || 7) + 2,
              weight: ((style.weight as number) || 1.5) + 1,
            });
          } else if (target.setStyle) {
            target.setStyle({
              weight: ((style.weight as number) || 2) + 2,
              fillOpacity: Math.min(((style.fillOpacity as number) || 0.5) + 0.2, 1),
            });
          }
        },
        mouseout: (e: import('leaflet').LeafletMouseEvent) => {
          const target = e.target as any;
          if (layer.type === 'point') {
            target.setStyle({
              radius: (style.radius as number) || 7,
              weight: (style.weight as number) || 1.5,
            });
          } else if (geojsonLayer) {
            geojsonLayer.resetStyle(target);
          }
        },
      });
    };

    if (layer.type === 'point') {
      geojsonLayer = L.geoJSON(geojsonData, {
        renderer,
        onEachFeature,
        pointToLayer: (_feature, latlng) => {
          return L.circleMarker(latlng, {
            renderer,
            radius: (style.radius as number) || 7,
            fillColor: (style.fillColor as string) || '#3b82f6',
            color: (style.color as string) || '#2563eb',
            weight: (style.weight as number) || 1.5,
            opacity: 1,
            fillOpacity: (style.fillOpacity as number) || 0.85,
          });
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
      });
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
