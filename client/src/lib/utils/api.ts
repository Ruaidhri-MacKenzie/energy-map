const BASE_URL = '/data';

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
  const res = await fetch(`${BASE_URL}/layers.json`);
  if (!res.ok) throw new Error(`Failed to fetch layers: ${res.statusText}`);
  return res.json();
}

export async function fetchFeatures(
  layerId: number,
  _bbox?: [number, number, number, number]
): Promise<GeoJSON.FeatureCollection> {
  const res = await fetch(`${BASE_URL}/features/${layerId}.json`);
  if (!res.ok) throw new Error(`Failed to fetch features: ${res.statusText}`);
  return res.json();
}
