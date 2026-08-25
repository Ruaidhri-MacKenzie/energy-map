<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';
  import { BASEMAPS } from '$lib/utils/basemaps';
  import 'leaflet/dist/leaflet.css';

  interface Props {
    basemap?: string;
    onMapReady?: (map: L.Map, L: typeof import('leaflet')) => void;
  }

  let { basemap = 'default', onMapReady }: Props = $props();

  let mapContainer: HTMLDivElement;
  let mapInstance = $state<import('leaflet').Map | null>(null);
  let leafletLib = $state<typeof import('leaflet') | null>(null);
  let currentTileLayer: import('leaflet').TileLayer | null = null;
  let currentBasemapId: string | null = null;
  let resizeObserver: ResizeObserver | undefined;

  function applyBasemap(selectedId: string) {
    if (!mapInstance || !leafletLib) return;
    if (currentBasemapId === selectedId && currentTileLayer) return;

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const option = BASEMAPS[selectedId] || BASEMAPS['default'];

    let tileUrl = option.url;
    let tileAttribution = option.attribution;
    let maxZoom = option.maxZoom || 19;
    let maxNativeZoom = option.maxNativeZoom || 19;
    let subdomains = option.subdomains || ['a', 'b', 'c'];
    let bgColor = option.background;

    if (selectedId === 'default' || !tileUrl) {
      if (prefersDark) {
        tileUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png';
        tileAttribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';
        subdomains = ['a', 'b', 'c', 'd'];
        bgColor = '#12161a';
      } else {
        tileUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png';
        tileAttribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';
        subdomains = ['a', 'b', 'c', 'd'];
        bgColor = '#e5e3df';
      }
    }

    // Remove existing tile layer
    if (currentTileLayer) {
      try {
        mapInstance.removeLayer(currentTileLayer);
      } catch (e) {}
    }

    // Create and add new tile layer
    const newTileLayer = leafletLib.tileLayer(tileUrl, {
      attribution: tileAttribution,
      maxZoom,
      maxNativeZoom,
      subdomains,
      keepBuffer: 8,
    });

    newTileLayer.addTo(mapInstance);
    newTileLayer.bringToBack();
    currentTileLayer = newTileLayer;
    currentBasemapId = selectedId;

    if (mapContainer) {
      mapContainer.style.backgroundColor = bgColor;
    }
  }

  // Reactive effect tracking basemap prop changes
  $effect(() => {
    const target = basemap;
    if (mapInstance && leafletLib) {
      applyBasemap(target);
    }
  });

  onMount(async () => {
    if (!browser) return;

    // Dynamic import for SSR safety
    const L = await import('leaflet');
    leafletLib = L;

    const map = L.map(mapContainer, {
      center: [54.5, -2.5], // UK center
      zoom: 6,
      minZoom: 3, // Prevent zooming out into void space
      maxZoom: 19,
      maxBounds: [
        [-85.05112878, -180], // South pole limit
        [85.05112878, 180]    // North pole limit
      ],
      maxBoundsViscosity: 1.0, // 100% solid boundary: blocks scrolling beyond top and bottom of map
      zoomControl: false, // Positioned bottom-right for clean UI
      preferCanvas: false, // Native SVG vectors eliminate canvas bitmap reposition displacement
      dragging: true, // Native smooth mouse click-and-drag and touch drag panning
      inertia: true, // Kinetic momentum gliding when dragging the map
      touchZoom: true, // Native pinch-to-zoom on touchscreens
      scrollWheelZoom: true, // Smooth mouse wheel zoom
      wheelPxPerZoomLevel: 60, // Smooth scroll progression
      zoomAnimation: true, // Native smooth zoom animation
      fadeAnimation: true, // Smooth tile cross-fade
      markerZoomAnimation: true,
    });

    mapInstance = map;

    // Apply the initial basemap
    applyBasemap(basemap);

    // Add zoom control to bottom-right (better for touch)
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Handle resize
    resizeObserver = new ResizeObserver(() => {
      map?.invalidateSize();
    });
    resizeObserver.observe(mapContainer);

    onMapReady?.(map, L);
  });

  onDestroy(() => {
    if (resizeObserver) {
      resizeObserver.disconnect();
    }
    if (mapInstance) {
      mapInstance.remove();
      mapInstance = null;
    }
  });
</script>

<div
  class="map-wrapper"
  bind:this={mapContainer}
  role="application"
  aria-label="Interactive map displaying energy data layers"
></div>

<style>
  .map-wrapper {
    width: 100%;
    height: 100%;
    min-height: 0;
    z-index: 0;
    background-color: #e5e3df;
  }

  @media (prefers-color-scheme: dark) {
    .map-wrapper {
      background-color: #12161a;
    }
  }

  /* Ensure Leaflet controls don't overlap with our UI */
  :global(.leaflet-control-zoom) {
    border: none !important;
    box-shadow: var(--shadow-md) !important;
  }

  :global(.leaflet-control-zoom a) {
    width: 36px !important;
    height: 36px !important;
    line-height: 36px !important;
    font-size: 18px !important;
    border-radius: var(--radius-sm) !important;
    background: var(--color-surface) !important;
    color: var(--color-text) !important;
  }

  :global(.leaflet-control-zoom a:hover) {
    background: var(--color-surface-dim) !important;
  }

  /* Mouse cursor styling for intuitive drag panning */
  :global(.leaflet-grab) {
    cursor: grab !important;
  }

  :global(.leaflet-dragging .leaflet-grab),
  :global(.leaflet-dragging) {
    cursor: grabbing !important;
  }
</style>
