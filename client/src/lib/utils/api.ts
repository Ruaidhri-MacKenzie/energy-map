import { base } from '$app/paths';

export interface Layer {
  id: number;
  name: string;
  description: string | null;
  type: 'point' | 'line' | 'polygon';
  style_config: Record<string, unknown>;
  visible: boolean;
  created_at: string;
}

function getCoordinates(geometry: any): [number, number][] {
  const coords: [number, number][] = [];
  function extract(node: any) {
    if (!node || !Array.isArray(node)) return;
    if (typeof node[0] === 'number' && typeof node[1] === 'number') {
      coords.push(node as [number, number]);
    } else {
      for (const child of node) {
        extract(child);
      }
    }
  }
  if (geometry && geometry.coordinates) {
    extract(geometry.coordinates);
  }
  return coords;
}

function featureInBBox(
  geometry: any,
  minLng: number,
  minLat: number,
  maxLng: number,
  maxLat: number
): boolean {
  const coords = getCoordinates(geometry);
  if (coords.length === 0) return false;

  let gMinLng = Infinity;
  let gMaxLng = -Infinity;
  let gMinLat = Infinity;
  let gMaxLat = -Infinity;

  for (const [lng, lat] of coords) {
    if (lng < gMinLng) gMinLng = lng;
    if (lng > gMaxLng) gMaxLng = lng;
    if (lat < gMinLat) gMinLat = lat;
    if (lat > gMaxLat) gMaxLat = lat;
  }

  return !(gMaxLng < minLng || gMinLng > maxLng || gMaxLat < minLat || gMinLat > maxLat);
}

export async function fetchLayers(): Promise<Layer[]> {
  const res = await fetch(`${base}/data/layers.json`);
  if (!res.ok) throw new Error(`Failed to fetch layers: ${res.statusText}`);
  return res.json();
}

export async function fetchFeatures(
  layerId: number,
  bbox?: [number, number, number, number]
): Promise<GeoJSON.FeatureCollection> {
  const res = await fetch(`${base}/data/features/${layerId}.json`);
  if (!res.ok) throw new Error(`Failed to fetch features for layer ${layerId}: ${res.statusText}`);
  const data: GeoJSON.FeatureCollection = await res.json();
  if (bbox && data.features) {
    const [minLng, minLat, maxLng, maxLat] = bbox;
    return {
      ...data,
      features: data.features.filter((f) =>
        featureInBBox(f.geometry, minLng, minLat, maxLng, maxLat)
      ),
    };
  }
  return data;
}
