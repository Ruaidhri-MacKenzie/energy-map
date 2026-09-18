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
  import VideoPlayerModal from '$lib/components/VideoPlayerModal.svelte';
  import type { Layer } from '$lib/utils/api';
  import {
    loadLayers,
    toggleLayer,
    showLayer,
    hideLayer,
    getLayerState,
    GBE_LAYER_ID,
    GBE_SCHOOLS_LAYER_ID,
    GBE_HOSPITALS_LAYER_ID,
    GBE_COMMUNITY_LAYER_ID,
    preloadAllLayers,
  } from '$lib/stores/layers.svelte';
  import { gbeStore } from '$lib/stores/gbe.svelte';
  import type { GbeProject } from '$lib/utils/gbeData';
  import { initKeyboardShortcuts, destroyKeyboardShortcuts } from '$lib/utils/keyboard';

  let layers = $state<Layer[]>([]);
  let activeLayers = $state(new Set<number>([GBE_LAYER_ID]));
  let selectedBasemap = $state<string>('dark');
  let mapInstance = $state<any>(null);
  let leafletLib = $state<any>(null);

  let selectedFeature = $state<GeoJSON.Feature | null>(null);
  let selectedLatLng = $state<any>(null);
  let layerPanelComponent = $state<any>(null);

  function onFeatureSelect(feature: GeoJSON.Feature, latlng: any) {
    selectedFeature = feature;
    selectedLatLng = latlng;
    gbeStore.wakeFromAttract();
  }

  onMount(() => {
    if (!browser) return;

    const urlParams = new URLSearchParams(window.location.search);
    const tabParam = urlParams.get('tab') as any;
    if (
      tabParam &&
      ['map', 'projects', 'impact', 'solar', 'verticals', 'about'].includes(tabParam)
    ) {
      gbeStore.setTab(tabParam);
    }
    const popupParam = urlParams.get('popup');
    if (popupParam) {
      const proj =
        gbeStore.projects.find((p) => p.slug === popupParam || String(p.id) === popupParam) ||
        gbeStore.projects[0];
      if (proj) {
        selectedFeature = {
          type: 'Feature',
          id: proj.id,
          geometry: { type: 'Point', coordinates: [proj.lng, proj.lat] },
          properties: { ...proj },
        };
      }
    }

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
      onCloseAll: handleCloseAll,
    });
  }

  function handleCloseAll() {
    handleClosePopup();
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

  async function handleResetMap() {
    // 0. Scroll layer panel to top
    layerPanelComponent?.scrollToTop?.();

    if (!mapInstance || !leafletLib) return;

    // 1. Stop any in-progress animations
    mapInstance.stop();

    // 2. Close any active popup or project selection
    handleClosePopup();
    gbeStore.selectProject(null);

    // 2. Reset basemap to Dark
    selectedBasemap = 'dark';

    // 3. Hide all non-GBE data layers
    for (const layer of layers) {
      if (layer.id !== GBE_LAYER_ID) {
        hideLayer(layer.id, mapInstance);
      }
    }

    // 4. Ensure GBE confirmed projects layer is active and visible
    if (!activeLayers.has(GBE_LAYER_ID)) {
      await showLayer(GBE_LAYER_ID, mapInstance, leafletLib, onFeatureSelect);
    }
    activeLayers = new Set(getLayerState().activeLayers);

    // 5. Center map so UK is in view (returning to initial state)
    mapInstance.invalidateSize();
    mapInstance.flyTo([54.5, -2.5], 6, {
      duration: 1.2,
      easeLinearity: 0.25,
    });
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

  async function flyToDeliveredScheme(scheme: any) {
    const featureObj: GeoJSON.Feature = {
      type: 'Feature',
      id: scheme.id,
      geometry: { type: 'Point', coordinates: [scheme.lng, scheme.lat] },
      properties: { ...scheme },
    };

    gbeStore.setTab('map');
    if (!mapInstance || !leafletLib) return;

    const targetLayerId =
      scheme.layer_id ||
      (scheme.scheme === 'Solar on schools'
        ? GBE_SCHOOLS_LAYER_ID
        : scheme.scheme === 'Solar on hospitals'
          ? GBE_HOSPITALS_LAYER_ID
          : GBE_COMMUNITY_LAYER_ID);

    // Ensure target Delivered Schemes layer is active so the point is visible on map
    if (!activeLayers.has(targetLayerId)) {
      await showLayer(targetLayerId, mapInstance, leafletLib, onFeatureSelect);
      activeLayers = new Set(getLayerState().activeLayers);
    }

    selectedFeature = featureObj;
    selectedLatLng = leafletLib.latLng(scheme.lat, scheme.lng);

    mapInstance.invalidateSize();
    mapInstance.setView([54.5, -2.5], 6, { animate: false });
    setTimeout(() => {
      if (!mapInstance) return;
      mapInstance.flyTo([scheme.lat, scheme.lng], 13, {
        duration: 2.5,
        easeLinearity: 0.25,
      });
    }, 80);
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
      <!-- Sidebar for Layer Controls (permanently open) -->
      <aside class="sidebar">
        <LayerPanel
          bind:this={layerPanelComponent}
          {layers}
          {activeLayers}
          onToggleLayer={handleToggleLayer}
          onResetMap={handleResetMap}
        />
      </aside>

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
      <LiveSolarFeed onFlyToSite={flyToDeliveredScheme} />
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

  <!-- Global Video & High-Res Media Viewer Modal -->
  {#if gbeStore.activeMediaModal}
    <VideoPlayerModal
      isOpen={!!gbeStore.activeMediaModal}
      mediaUrl={gbeStore.activeMediaModal.mediaUrl}
      mediaType={gbeStore.activeMediaModal.mediaType}
      title={gbeStore.activeMediaModal.title}
      location={gbeStore.activeMediaModal.location}
      category={gbeStore.activeMediaModal.category}
      description={gbeStore.activeMediaModal.description}
      speaker={gbeStore.activeMediaModal.speaker}
      linkedinUrl={gbeStore.activeMediaModal.linkedinUrl}
      onClose={() => gbeStore.closeMediaModal()}
    />
  {/if}
</div>

<style>
  .app-layout {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100vh;
    background: #041026;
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
    background: #081d3d;
    border-right: 1px solid rgba(80, 176, 191, 0.2);
    flex-shrink: 0;
    z-index: 100;
  }

  .map-area {
    flex: 1;
    min-width: 0;
    position: relative;
    height: 100%;
  }

  .feature-detail-overlay {
    position: absolute;
    top: 16px;
    right: 16px;
    z-index: 500;
    max-width: 400px;
  }

  .basemap-control-container {
    position: absolute;
    bottom: 24px;
    left: 16px;
    z-index: 500;
  }
</style>
