<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';
  import Map from '$lib/components/Map.svelte';
  import LayerPanel from '$lib/components/LayerPanel.svelte';
  import BottomSheet from '$lib/components/BottomSheet.svelte';
  import FeaturePopup from '$lib/components/FeaturePopup.svelte';
  import SearchBar from '$lib/components/SearchBar.svelte';
  import LocateButton from '$lib/components/LocateButton.svelte';
  import BasemapSelector from '$lib/components/BasemapSelector.svelte';
  import type { Layer } from '$lib/utils/api';
  import { loadLayers, toggleLayer, showLayer, hideLayer, getLayerState } from '$lib/stores/layers.svelte';
  import { initKeyboardShortcuts, destroyKeyboardShortcuts } from '$lib/utils/keyboard';

  let layers = $state<Layer[]>([]);
  let activeLayers = $state(new Set<number>());
  let selectedBasemap = $state<string>('default');
  let sidebarOpen = $state(true);
  let isMobile = $state(false);
  let mapInstance = $state<any>(null);
  let leafletLib = $state<any>(null);
  let searchBarApi = $state<any>(null);

  let selectedFeature = $state<GeoJSON.Feature | null>(null);
  let selectedLatLng = $state<any>(null);

  function onFeatureSelect(feature: GeoJSON.Feature, latlng: any) {
    selectedFeature = feature;
    selectedLatLng = latlng;
  }

  // Responsive breakpoint detection
  onMount(() => {
    if (!browser) return;

    const mql = window.matchMedia('(max-width: 768px)');
    isMobile = mql.matches;
    const handler = (e: MediaQueryListEvent) => { isMobile = e.matches; };
    mql.addEventListener('change', handler);

    // Load layer metadata into the store (starts hidden by default)
    loadLayers().then(() => {
      layers = getLayerState().layers;
    });

    return () => {
      mql.removeEventListener('change', handler);
      destroyKeyboardShortcuts();
    };
  });

  onDestroy(() => {
    if (browser) destroyKeyboardShortcuts();
  });

  function handleMapReady(map: any, L: any) {
    mapInstance = map;
    leafletLib = L;

    initKeyboardShortcuts({
      map: mapInstance,
      onToggleLayerPanel: () => { sidebarOpen = !sidebarOpen; },
      onFocusSearch: () => { searchBarApi?.focus(); },
      onCloseAll: handleCloseAll,
    });
  }

  function handleCloseAll() {
    handleClosePopup();
    if (!isMobile) sidebarOpen = false;
  }

  function handleClosePopup() {
    selectedFeature = null;
    selectedLatLng = null;
  }

  async function handleToggleLayer(layerId: number) {
    if (!mapInstance || !leafletLib) return;

    await toggleLayer(layerId, mapInstance, leafletLib, onFeatureSelect);
    activeLayers = new Set(getLayerState().activeLayers);
  }

  async function handleToggleAll(showAll: boolean) {
    if (!mapInstance || !leafletLib) return;

    for (const layer of layers) {
      const isActive = activeLayers.has(layer.id);
      if (showAll && !isActive) {
        await showLayer(layer.id, mapInstance, leafletLib, onFeatureSelect);
      } else if (!showAll && isActive) {
        hideLayer(layer.id, mapInstance);
      }
    }
    activeLayers = new Set(getLayerState().activeLayers);
  }

  function handleFlyTo(feature: GeoJSON.Feature) {
    if (!mapInstance || !leafletLib) return;

    const layer = leafletLib.geoJSON(feature);
    const bounds = layer.getBounds();
    
    if (feature.geometry.type === 'Point') {
      mapInstance.flyTo(bounds.getCenter(), 14);
    } else {
      mapInstance.flyToBounds(bounds, { padding: [50, 50] });
    }
    
    selectedFeature = feature;
  }

  function handleSelectBasemap(basemapId: string) {
    selectedBasemap = basemapId;
  }
</script>

<div class="map-page">
  <!-- Desktop/Tablet Sidebar -->
  {#if !isMobile}
    <div class="sidebar" class:collapsed={!sidebarOpen}>
      <LayerPanel
        {layers}
        {activeLayers}
        {selectedBasemap}
        onToggleLayer={handleToggleLayer}
        onToggleAll={handleToggleAll}
        onSelectBasemap={handleSelectBasemap}
        onClose={() => { sidebarOpen = false; }}
      />
    </div>
    {#if !sidebarOpen}
      <button class="sidebar-toggle" onclick={() => { sidebarOpen = true; }} aria-label="Open layers panel">
        <!-- Layers icon SVG -->
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="12 2 2 7 12 12 22 7 12 2"/>
          <polyline points="2 17 12 22 22 17"/>
          <polyline points="2 12 12 17 22 12"/>
        </svg>
      </button>
    {/if}
  {/if}

  <!-- Map -->
  <div class="map-area">
    <Map onMapReady={handleMapReady} basemap={selectedBasemap} />
    
    <!-- Search Bar -->
    <div class="search-container">
      <SearchBar
        onFlyTo={handleFlyTo}
        onMounted={(api) => { searchBarApi = api; }}
      />
    </div>

    <!-- Quick Basemap Selector Control (Floating bottom-left) -->
    <div class="basemap-control-container">
      <BasemapSelector
        {selectedBasemap}
        onSelectBasemap={handleSelectBasemap}
      />
    </div>

    <!-- Locate Button -->
    {#if mapInstance && leafletLib}
      <div class="locate-container">
        <LocateButton map={mapInstance} L={leafletLib} />
      </div>
    {/if}
    
    {#if !isMobile && selectedFeature}
      <div class="feature-detail-panel">
        <FeaturePopup feature={selectedFeature} onClose={handleClosePopup} />
      </div>
    {/if}
  </div>

  <!-- Mobile Bottom Sheet -->
  {#if isMobile}
    <BottomSheet title={selectedFeature ? "Feature Details" : "Layers & Styles"}>
      {#if selectedFeature}
        <FeaturePopup feature={selectedFeature} onClose={handleClosePopup} />
      {:else}
        <LayerPanel
          {layers}
          {activeLayers}
          {selectedBasemap}
          onToggleLayer={handleToggleLayer}
          onToggleAll={handleToggleAll}
          onSelectBasemap={handleSelectBasemap}
        />
      {/if}
    </BottomSheet>
  {/if}
</div>

<style>
  .map-page {
    display: flex;
    width: 100%;
    height: 100%;
    position: relative;
  }

  .sidebar {
    width: var(--sidebar-width, 320px);
    height: 100%;
    background: var(--color-surface, #fff);
    border-right: 1px solid var(--color-border, #ddd);
    flex-shrink: 0;
    transition: margin-left var(--transition-normal, 0.3s ease);
    z-index: 10;
  }

  .sidebar.collapsed {
    margin-left: calc(-1 * var(--sidebar-width, 320px));
  }

  .sidebar-toggle {
    position: absolute;
    top: 16px;
    left: 16px;
    z-index: 1000;
    background: var(--color-surface, #fff);
    padding: 10px;
    border-radius: var(--radius-md, 8px);
    box-shadow: var(--shadow-md, 0 4px 6px -1px rgba(0,0,0,0.1));
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text, #333);
  }

  .map-area {
    flex: 1;
    min-width: 0;
    position: relative;
  }

  @media (max-width: 1024px) and (min-width: 769px) {
    .sidebar {
      position: absolute;
      left: 0;
      top: 0;
      z-index: 1000;
      box-shadow: var(--shadow-lg, 0 10px 15px -3px rgba(0,0,0,0.1));
    }
  }

  .feature-detail-panel {
    position: absolute;
    top: 16px;
    right: 16px;
    z-index: 1000;
    max-width: 360px;
    max-height: calc(100vh - 32px);
    overflow-y: auto;
    border-radius: var(--radius-md, 8px);
    box-shadow: var(--shadow-lg, 0 10px 15px -3px rgba(0,0,0,0.1));
  }

  .search-container {
    position: absolute;
    top: 16px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;
    width: 90%;
    max-width: 400px;
  }

  .basemap-control-container {
    position: absolute;
    bottom: 24px;
    left: 16px;
    z-index: 1000;
  }

  .locate-container {
    position: absolute;
    bottom: 100px; /* Above zoom controls */
    right: 16px;
    z-index: 1000;
  }

  @media (max-width: 768px) {
    .basemap-control-container {
      bottom: 90px; /* Above bottom sheet peek handle on mobile */
    }
  }
</style>
