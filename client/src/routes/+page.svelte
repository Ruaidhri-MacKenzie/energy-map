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
  import SearchBar from '$lib/components/SearchBar.svelte';
  import LocateButton from '$lib/components/LocateButton.svelte';
  import BasemapSelector from '$lib/components/BasemapSelector.svelte';
  import type { Layer } from '$lib/utils/api';
  import { loadLayers, toggleLayer, showLayer, hideLayer, getLayerState } from '$lib/stores/layers.svelte';
  import { gbeStore } from '$lib/stores/gbe.svelte';
  import type { GbeProject, GbeLiveSolarSite } from '$lib/utils/gbeData';
  import { initKeyboardShortcuts, destroyKeyboardShortcuts } from '$lib/utils/keyboard';

  let layers = $state<Layer[]>([]);
  let activeLayers = $state(new Set<number>());
  let selectedBasemap = $state<string>('dark');
  let sidebarOpen = $state(false); // Collapsed by default for clean touch presentation
  let mapInstance = $state<any>(null);
  let leafletLib = $state<any>(null);
  let searchBarApi = $state<any>(null);

  let selectedFeature = $state<GeoJSON.Feature | null>(null);
  let selectedLatLng = $state<any>(null);
  let gbeMarkersLayer = $state<any>(null);

  function onFeatureSelect(feature: GeoJSON.Feature, latlng: any) {
    selectedFeature = feature;
    selectedLatLng = latlng;
    gbeStore.wakeFromAttract();
  }

  onMount(() => {
    if (!browser) return;

    loadLayers().then(() => {
      layers = getLayerState().layers;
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

    renderGbeProjectMarkers(map, L);

    initKeyboardShortcuts({
      map: mapInstance,
      onToggleLayerPanel: () => { sidebarOpen = !sidebarOpen; },
      onFocusSearch: () => { searchBarApi?.focus(); },
      onCloseAll: handleCloseAll,
    });
  }

  function renderGbeProjectMarkers(map: any, L: any) {
    if (!map || !L) return;

    if (gbeMarkersLayer) {
      map.removeLayer(gbeMarkersLayer);
    }

    const markerGroup = L.layerGroup();

    for (const proj of gbeStore.projects) {
      const isHq = proj.slug === 'gbe-hq-aberdeen';
      const iconHtml = `
        <div class="gbe-pin-beacon ${isHq ? 'hq' : ''}">
          <div class="gbe-pin-pulse"></div>
          <div class="gbe-pin-core"></div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'gbe-custom-pin',
        iconSize: isHq ? [44, 44] : [32, 32],
        iconAnchor: isHq ? [22, 22] : [16, 16]
      });

      const marker = L.marker([proj.lat, proj.lng], { icon: customIcon });

      const featureObj: GeoJSON.Feature = {
        type: 'Feature',
        id: proj.id,
        geometry: {
          type: 'Point',
          coordinates: [proj.lng, proj.lat]
        },
        properties: {
          ...proj
        }
      };

      marker.on('click', (e: any) => {
        onFeatureSelect(featureObj, e.latlng);
        gbeStore.selectProject(proj);
      });

      markerGroup.addLayer(marker);
    }

    markerGroup.addTo(map);
    gbeMarkersLayer = markerGroup;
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
      mapInstance.flyTo(bounds.getCenter(), 13, { duration: 1.5 });
    } else {
      mapInstance.flyToBounds(bounds, { padding: [60, 60], duration: 1.5 });
    }
    selectedFeature = feature;
  }

  function flyToAberdeenHq() {
    gbeStore.setTab('map');
    if (mapInstance) {
      mapInstance.flyTo([57.1497, -2.0943], 12, { duration: 1.8 });
      const hqProj = gbeStore.projects.find(p => p.slug === 'gbe-hq-aberdeen');
      if (hqProj) {
        gbeStore.selectProject(hqProj);
        selectedFeature = {
          type: 'Feature',
          id: hqProj.id,
          geometry: { type: 'Point', coordinates: [hqProj.lng, hqProj.lat] },
          properties: { ...hqProj }
        };
      }
    }
  }

  function flyToGbeProject(project: GbeProject) {
    gbeStore.setTab('map');
    if (mapInstance) {
      mapInstance.flyTo([project.lat, project.lng], 12, { duration: 1.5 });
      selectedFeature = {
        type: 'Feature',
        id: project.id,
        geometry: { type: 'Point', coordinates: [project.lng, project.lat] },
        properties: { ...project }
      };
    }
  }

  function flyToSolarSite(site: GbeLiveSolarSite) {
    gbeStore.setTab('map');
    if (mapInstance) {
      mapInstance.flyTo([site.lat, site.lng], 14, { duration: 1.5 });
      selectedFeature = {
        type: 'Feature',
        id: site.id,
        geometry: { type: 'Point', coordinates: [site.lng, site.lat] },
        properties: {
          name: site.facility_name,
          category: site.facility_type === 'hospital' ? 'NHS Hospital Solar' : 'School Solar',
          region: site.region,
          capacity_kw: site.capacity_kw,
          current_generation_kw: site.current_generation_kw,
          daily_generation_kwh: site.daily_generation_kwh,
          annual_bill_savings_gbp: site.annual_bill_savings_gbp
        }
      };
    }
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
          onClose={() => { sidebarOpen = false; }}
        />
      </div>

      {#if !sidebarOpen}
        <button class="sidebar-toggle-btn" onclick={() => { sidebarOpen = true; }} aria-label="Open energy layers">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="12 2 2 7 12 12 22 7 12 2"/>
            <polyline points="2 17 12 22 22 17"/>
            <polyline points="2 12 12 17 22 12"/>
          </svg>
          <span class="btn-label">GIS Layers</span>
        </button>
      {/if}

      <!-- Map Surface -->
      <div class="map-area">
        <Map onMapReady={handleMapReady} basemap={selectedBasemap} />
        
        <!-- Search Bar -->
        <div class="search-container">
          <SearchBar
            onFlyTo={handleFlyTo}
            onMounted={(api) => { searchBarApi = api; }}
          />
        </div>

        <!-- Basemap Quick Selector -->
        <div class="basemap-control-container">
          <BasemapSelector
            {selectedBasemap}
            onSelectBasemap={handleSelectBasemap}
          />
        </div>

        <!-- Locate User Location -->
        {#if mapInstance && leafletLib}
          <div class="locate-container">
            <LocateButton map={mapInstance} L={leafletLib} />
          </div>
        {/if}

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
      <LiveSolarFeed onFlyToSite={flyToSolarSite} />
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
    display: none;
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

  .search-container {
    position: absolute;
    top: 16px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 500;
    width: 90%;
    max-width: 420px;
  }

  .basemap-control-container {
    position: absolute;
    bottom: 24px;
    left: 16px;
    z-index: 500;
  }

  .locate-container {
    position: absolute;
    bottom: 90px;
    right: 16px;
    z-index: 500;
  }
</style>
