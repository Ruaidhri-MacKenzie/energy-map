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
        tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
        tileAttribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
        subdomains = ['a', 'b', 'c'];
        bgColor = '#e5e3df';
      }
    }

    // Remove existing tile layer
    if (currentTileLayer) {
      try {
        mapInstance.removeLayer(currentTileLayer);
      } catch (e) {}
    }

    // Create and add new tile layer with extensive buffering to eliminate zoom flashing
    const newTileLayer = leafletLib.tileLayer(tileUrl, {
      attribution: tileAttribution,
      maxZoom,
      maxNativeZoom,
      subdomains,
      keepBuffer: 16, // Generous tile buffer retention so tiles are kept in memory across zoom levels
      updateWhenZooming: false, // Prevents redraw thrashing during zoom transitions
      updateWhenIdle: true, // Only fetch new tiles when zoom/pan settles
      updateInterval: 150,
      crossOrigin: 'anonymous',
    });

    newTileLayer.addTo(mapInstance);
    newTileLayer.bringToBack();
    currentTileLayer = newTileLayer;
    currentBasemapId = selectedId;

    // Update container background colors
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
      preferCanvas: true, // Use HTML5 Canvas renderer for 60fps performance with real GIS points
      dragging: true, // Native smooth mouse click-and-drag and touch drag panning
      touchZoom: true, // Native pinch-to-zoom on touchscreens
      scrollWheelZoom: true, // Smooth mouse wheel zoom
      wheelDebounceTime: 120, // Coalesces rapid mouse wheel ticks to prevent rapid strobe zoom
      wheelPxPerZoomLevel: 120, // Clean zoom progression per wheel notch
      zoomSnap: 1, // Integer zoom levels prevent fractional tile alignment jitter
      zoomDelta: 1,
      doubleClickZoom: true,
      boxZoom: true,
      // Disable zoom and marker animations to completely prevent canvas scaling ghosting / double-point flashes
      zoomAnimation: false,
      markerZoomAnimation: false,
      fadeAnimation: false,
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
    background-color: #e5e3df; /* Warm neutral matching OSM basemap land tone */
  }

  /* Set Leaflet map container and panes background to match the map theme with ZERO CSS transitions to prevent contrast flashes */
  :global(.leaflet-container),
  :global(.leaflet-pane),
  :global(.leaflet-tile-pane),
  :global(.leaflet-tile-container) {
    background-color: inherit;
    transition: none !important;
  }

  /* Solid tile opacity with no fade-in or loading transparency gaps */
  :global(.leaflet-tile) {
    opacity: 1 !important;
    image-rendering: auto;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    transform: translate3d(0, 0, 0);
  }

  /* Prevent canvas scaling artifacts or ghosting during map movements */
  :global(.leaflet-tile-container),
  :global(.leaflet-zoom-animated),
  :global(.leaflet-overlay-pane canvas),
  :global(.leaflet-pane canvas) {
    transition: none !important;
    animation: none !important;
  }

  @media (prefers-color-scheme: dark) {
    .map-wrapper {
      background-color: #12161a !important; /* Matches Carto Dark basemap tone */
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
