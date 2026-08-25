const BASE_URL = '/api';

export interface Layer {
  id: number;
  name: string;
  description: string | null;
  type: 'point' | 'line' | 'polygon';
  style_config: Record<string, unknown>;
  visible: boolean;
  created_at: string;
}

export async function fetchLayers(): Promise<Layer[]> {
  const res = await fetch(`${BASE_URL}/layers`);
  if (!res.ok) throw new Error(`Failed to fetch layers: ${res.statusText}`);
  return res.json();
}

export async function fetchFeatures(
  layerId: number,
  bbox?: [number, number, number, number]
): Promise<GeoJSON.FeatureCollection> {
  let url = `${BASE_URL}/features/${layerId}`;
  if (bbox) {
    url += `?bbox=${bbox.join(',')}`;
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch features: ${res.statusText}`);
  return res.json();
}
