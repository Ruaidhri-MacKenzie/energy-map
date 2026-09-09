<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';
  import Map from '$lib/components/Map.svelte';
  import GbeHeader from '$lib/components/GbeHeader.svelte';
  import AttractLoop from '$lib/components/AttractLoop.svelte';
  import ProjectShowcasePanel from '$lib/components/ProjectShowcasePanel.svelte';
  import SizeOfThePrizeModal from '$lib/components/SizeOfThePrizeModal.svelte';
  import LiveSolarFeed from '$lib/components/LiveSolarFeed.svelte';
  import TechnologyVerticals from '$lib/components/TechnologyVerticals.svelte';
  import AboutGbeModal from '$lib/components/AboutGbeModal.svelte';
  import LayerPanel from '$lib/components/LayerPanel.svelte';
  import FeaturePopup from '$lib/components/FeaturePopup.svelte';
  import BasemapSelector from '$lib/components/BasemapSelector.svelte';
  import type { Layer } from '$lib/utils/api';
  import {
    loadLayers,
    toggleLayer,
    showLayer,
    hideLayer,
    getLayerState,
    GBE_LAYER_ID,
    preloadAllLayers,
  } from '$lib/stores/layers.svelte';
  import { gbeStore } from '$lib/stores/gbe.svelte';
  import type { GbeProject } from '$lib/utils/gbeData';
  import { initKeyboardShortcuts, destroyKeyboardShortcuts } from '$lib/utils/keyboard';

  let layers = $state<Layer[]>([]);
  let activeLayers = $state(new Set<number>([GBE_LAYER_ID]));
  let selectedBasemap = $state<string>('dark');
  let sidebarOpen = $state(false); // Collapsed by default for clean touch presentation
  let mapInstance = $state<any>(null);
  let leafletLib = $state<any>(null);

  let selectedFeature = $state<GeoJSON.Feature | null>(null);
  let selectedLatLng = $state<any>(null);

  function onFeatureSelect(feature: GeoJSON.Feature, latlng: any) {
    selectedFeature = feature;
    selectedLatLng = latlng;
    gbeStore.wakeFromAttract();
  }

  onMount(() => {
    if (!browser) return;

    loadLayers().then(() => {
      layers = getLayerState().layers;
      activeLayers = new Set(getLayerState().activeLayers);
      if (mapInstance && leafletLib) {
        showLayer(GBE_LAYER_ID, mapInstance, leafletLib, onFeatureSelect);
        preloadAllLayers();
      }
    });

    return () => {
      destroyKeyboardShortcuts();
    };
  });

  onDestroy(() => {
    if (browser) destroyKeyboardShortcuts();
  });

  function handleMapReady(map: any, L: any) {
    mapInstance = map;
    leafletLib = L;

    showLayer(GBE_LAYER_ID, map, L, onFeatureSelect);
    preloadAllLayers();

    initKeyboardShortcuts({
      map: mapInstance,
      onToggleLayerPanel: () => {
        sidebarOpen = !sidebarOpen;
      },
      onCloseAll: handleCloseAll,
    });
  }

  function handleCloseAll() {
    handleClosePopup();
    sidebarOpen = false;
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
      if (showAll) {
        await showLayer(layer.id, mapInstance, leafletLib, onFeatureSelect);
      } else {
        hideLayer(layer.id, mapInstance);
      }
    }
    activeLayers = new Set(getLayerState().activeLayers);
  }

  $effect(() => {
    if (gbeStore.activeTab === 'map' && mapInstance) {
      setTimeout(() => {
        mapInstance.invalidateSize();
      }, 50);
    }
  });

  async function performFlyInToLocation(
    lat: number,
    lng: number,
    zoom: number = 13,
    featureObj: GeoJSON.Feature | null = null,
    gbeProj: GbeProject | null = null
  ) {
    gbeStore.setTab('map');
    if (!mapInstance || !leafletLib) return;

    // Ensure GBE layer is active if viewing a GBE project
    if (gbeProj && !activeLayers.has(GBE_LAYER_ID)) {
      await showLayer(GBE_LAYER_ID, mapInstance, leafletLib, onFeatureSelect);
      activeLayers = new Set(getLayerState().activeLayers);
    }

    if (gbeProj) {
      gbeStore.selectProject(gbeProj);
    }

    if (featureObj) {
      selectedFeature = featureObj;
      selectedLatLng = leafletLib.latLng(lat, lng);
    }

    // 1. Immediately reset view to whole UK overview without animation
    mapInstance.invalidateSize();
    mapInstance.setView([54.5, -2.5], 6, { animate: false });

    // 2. Smoothly fly from whole UK overview into the location
    setTimeout(() => {
      if (!mapInstance) return;
      mapInstance.invalidateSize();
      mapInstance.flyTo([lat, lng], zoom, {
        duration: 3.2,
        easeLinearity: 0.2,
      });
    }, 100);
  }

  async function flyToAberdeenHq() {
    const hqProj = gbeStore.projects.find((p) => p.slug === 'gbe-hq-aberdeen');
    const featureObj: GeoJSON.Feature = {
      type: 'Feature',
      id: hqProj?.id || 1,
      geometry: { type: 'Point', coordinates: [hqProj?.lng || -2.0943, hqProj?.lat || 57.1497] },
      properties: { ...(hqProj || {}) },
    };
    await performFlyInToLocation(57.1497, -2.0943, 13, featureObj, hqProj || null);
  }

  async function flyToGbeProject(project: GbeProject) {
    const featureObj: GeoJSON.Feature = {
      type: 'Feature',
      id: project.id,
      geometry: { type: 'Point', coordinates: [project.lng, project.lat] },
      properties: { ...project },
    };
    await performFlyInToLocation(project.lat, project.lng, 13, featureObj, project);
  }

  function handleSelectBasemap(basemapId: string) {
    selectedBasemap = basemapId;
  }
</script>

<div class="app-layout" class:touch-scale={gbeStore.touchTableMode}>
  <!-- Top Navigation & GBE Header -->
  <GbeHeader onFlyToAberdeen={flyToAberdeenHq} />

  <!-- Main Showcase Body -->
  <main class="main-content">
    <!-- 1. Interactive Map Explorer View -->
    <div class="map-view-wrapper" class:hidden={gbeStore.activeTab !== 'map'}>
      <!-- Sidebar for Layer Controls -->
      <div class="sidebar" class:collapsed={!sidebarOpen}>
        <LayerPanel
          {layers}
          {activeLayers}
          {selectedBasemap}
          onToggleLayer={handleToggleLayer}
          onToggleAll={handleToggleAll}
          onSelectBasemap={handleSelectBasemap}
          onClose={() => {
            sidebarOpen = false;
          }}
        />
      </div>

      {#if !sidebarOpen}
        <button
          class="sidebar-toggle-btn"
          onclick={() => {
            sidebarOpen = true;
          }}
          aria-label="Open energy layers"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
          </svg>
          <span class="btn-label">GIS Layers</span>
        </button>
      {/if}

      <!-- Map Surface -->
      <div class="map-area">
        <Map onMapReady={handleMapReady} basemap={selectedBasemap} />

        <!-- Basemap Quick Selector -->
        <div class="basemap-control-container">
          <BasemapSelector {selectedBasemap} onSelectBasemap={handleSelectBasemap} />
        </div>

        <!-- Selected Feature Detail Card -->
        {#if selectedFeature}
          <div class="feature-detail-overlay">
            <FeaturePopup feature={selectedFeature} onClose={handleClosePopup} />
          </div>
        {/if}
      </div>
    </div>

    <!-- 2. GBE Projects Portfolio Showcase -->
    {#if gbeStore.activeTab === 'projects'}
      <ProjectShowcasePanel onFlyToProject={flyToGbeProject} />
    {/if}

    <!-- 3. National Economic Impact Forecaster -->
    {#if gbeStore.activeTab === 'impact'}
      <SizeOfThePrizeModal />
    {/if}

    <!-- 4. Live Solar on Schools & Hospitals Telemetry Feed -->
    {#if gbeStore.activeTab === 'solar'}
      <LiveSolarFeed />
    {/if}

    <!-- 5. Strategic Technology Verticals -->
    {#if gbeStore.activeTab === 'verticals'}
      <TechnologyVerticals />
    {/if}

    <!-- 6. About GBE Organisation, Targets & Aberdeen HQ -->
    {#if gbeStore.activeTab === 'about'}
      <AboutGbeModal />
    {/if}
  </main>

  <!-- Attract Loop / Idle Screen Saver for Touch Table -->
  {#if gbeStore.isAttractMode}
    <AttractLoop />
  {/if}
</div>

<style>
  .app-layout {
    display: flex;
    flex-direction: column;
    width: 100vw;
    height: 100vh;
    background: #091322;
    overflow: hidden;
    position: relative;
  }

  .main-content {
    flex: 1;
    min-height: 0;
    position: relative;
    overflow: hidden;
  }

  .map-view-wrapper {
    display: flex;
    width: 100%;
    height: 100%;
    position: relative;
  }

  .map-view-wrapper.hidden {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    pointer-events: none;
    z-index: -10;
    visibility: hidden;
  }

  .sidebar {
    width: var(--sidebar-width, 340px);
    height: 100%;
    background: #0f1b30;
    border-right: 1px solid rgba(255, 255, 255, 0.1);
    flex-shrink: 0;
    transition: margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 100;
  }

  .sidebar.collapsed {
    margin-left: calc(-1 * var(--sidebar-width, 340px));
  }

  .sidebar-toggle-btn {
    position: absolute;
    top: 16px;
    left: 16px;
    z-index: 500;
    background: rgba(15, 27, 48, 0.9);
    border: 1px solid rgba(0, 210, 106, 0.4);
    color: #34d399;
    padding: 10px 16px;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.88rem;
    font-weight: 700;
    transition: all 0.2s ease;
  }

  .sidebar-toggle-btn:hover {
    background: rgba(0, 210, 106, 0.2);
    color: #ffffff;
    border-color: #00d26a;
  }

  .map-area {
    flex: 1;
    min-width: 0;
    position: relative;
  }

  .feature-detail-overlay {
    position: absolute;
    top: 16px;
    right: 16px;
    z-index: 500;
    max-width: 380px;
    max-height: calc(100vh - 110px);
    overflow-y: auto;
    border-radius: 14px;
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.6);
  }

  .basemap-control-container {
    position: absolute;
    bottom: 24px;
    left: 16px;
    z-index: 500;
  }
</style>
