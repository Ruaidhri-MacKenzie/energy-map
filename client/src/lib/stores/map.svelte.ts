import type { Map as LeafletMap, LatLngBounds } from 'leaflet';

let mapInstance: LeafletMap | null = $state(null);
let center: [number, number] = $state([54.5, -2.5]); // UK center
let zoom: number = $state(6);
let bounds: LatLngBounds | null = $state(null);

export function getMapState() {
  return { 
    get mapInstance() { return mapInstance; },
    get center() { return center; },
    get zoom() { return zoom; },
    get bounds() { return bounds; }
  };
}

export function setMapInstance(map: LeafletMap) {
  mapInstance = map;
}

export function updateView(newCenter: [number, number], newZoom: number, newBounds: LatLngBounds) {
  center = newCenter;
  zoom = newZoom;
  bounds = newBounds;
}

export function getMapInstance(): LeafletMap | null {
  return mapInstance;
}
