<script lang="ts">
  import type { Layer } from '$lib/utils/api';
  import { BASEMAP_LIST } from '$lib/utils/basemaps';
  import LayerItem from './LayerItem.svelte';

  interface Props {
    layers: Layer[];
    activeLayers: Set<number>;
    selectedBasemap?: string;
    onToggleLayer: (layerId: number) => void;
    onToggleAll?: (showAll: boolean) => void;
    onSelectBasemap?: (basemapId: string) => void;
    onClose?: () => void;
  }

  let {
    layers,
    activeLayers,
    selectedBasemap = 'dark',
    onToggleLayer,
    onToggleAll,
    onSelectBasemap,
    onClose,
  }: Props = $props();

  const activeCount = $derived(layers.filter((l) => activeLayers.has(l.id)).length);
</script>

<aside class="layer-panel" role="navigation" aria-label="Data Layers and Map Styles">
  <div class="panel-header">
    <div class="header-title-block">
      <h2>Data Layers</h2>
      <span class="active-count-badge">
        {activeCount} of {layers.length} visible
      </span>
    </div>
    <div class="header-actions">
      {#if onToggleAll}
        <button
          class="text-btn"
          onclick={() => onToggleAll(activeCount < layers.length)}
          aria-label={activeCount < layers.length ? 'Show all layers' : 'Hide all layers'}
        >
          {activeCount < layers.length ? 'Show All' : 'Hide All'}
        </button>
      {/if}
      {#if onClose}
        <button class="close-btn" onclick={onClose} aria-label="Close layers panel">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      {/if}
    </div>
  </div>

  <div class="panel-content">
    <!-- Basemap Selection Section -->
    {#if onSelectBasemap}
      <div class="section-container">
        <div class="section-title-row">
          <span class="section-label">Base Map Type</span>
        </div>
        <div class="basemap-chips-grid">
          {#each BASEMAP_LIST as bm (bm.id)}
            <button
              type="button"
              class="basemap-chip"
              class:selected={selectedBasemap === bm.id}
              onclick={() => onSelectBasemap?.(bm.id)}
              aria-pressed={selectedBasemap === bm.id}
            >
              <div class="chip-dot preview-{bm.id}"></div>
              <div class="chip-text-group">
                <span class="chip-name">{bm.name}</span>
              </div>
            </button>
          {/each}
        </div>
      </div>
      <div class="section-divider"></div>
    {/if}

    <!-- Energy Data Layers Section -->
    <div class="layers-section">
      {#if layers.length === 0}
        <p class="empty-state">No layers available</p>
      {:else}
        {#each layers as layer (layer.id)}
          <LayerItem {layer} active={activeLayers.has(layer.id)} onToggle={onToggleLayer} />
        {/each}
      {/if}
    </div>
  </div>
</aside>

<style>
  .layer-panel {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: var(--color-surface, #fff);
  }

  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 16px;
    border-bottom: 1px solid var(--color-border);
    gap: 8px;
    flex-shrink: 0;
  }

  .header-title-block {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .panel-header h2 {
    margin: 0;
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--color-text);
  }

  .active-count-badge {
    font-size: 0.75rem;
    color: var(--color-text-muted);
    font-weight: 500;
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .text-btn {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--color-primary);
    padding: 4px 8px;
    border-radius: var(--radius-sm);
    background: rgba(59, 130, 246, 0.08);
    transition: background-color var(--transition-fast);
  }

  .text-btn:hover {
    background: rgba(59, 130, 246, 0.16);
  }

  .close-btn {
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-muted);
    border-radius: var(--radius-sm);
  }

  :global(body.input-mouse) .close-btn:hover {
    background: rgba(0, 0, 0, 0.05);
    color: var(--color-text);
  }

  .panel-content {
    flex: 1;
    overflow-y: auto;
  }

  .section-container {
    padding: 12px 16px;
    background: var(--color-surface);
  }

  .section-title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  .section-label {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--color-text-muted);
  }

  .basemap-chips-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
  }

  .basemap-chip {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border-radius: var(--radius-sm);
    background: var(--color-surface-dim);
    border: 1px solid var(--color-border);
    cursor: pointer;
    text-align: left;
    transition: all var(--transition-fast);
  }

  .basemap-chip:hover {
    border-color: var(--color-primary);
  }

  .basemap-chip.selected {
    background: rgba(59, 130, 246, 0.1);
    border-color: var(--color-primary);
  }

  .chip-dot {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    flex-shrink: 0;
    border: 1px solid rgba(0, 0, 0, 0.15);
  }

  .preview-default {
    background: linear-gradient(135deg, #aad3df 50%, #191a1a 50%);
  }
  .preview-osm {
    background: #aad3df;
  }
  .preview-satellite {
    background: #1e3a24;
  }
  .preview-esri_light {
    background: #f2f3f4;
  }
  .preview-esri_dark {
    background: #181c24;
  }
  .preview-topo {
    background: #cbe6a3;
  }

  .chip-text-group {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .chip-name {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--color-text);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .section-divider {
    height: 1px;
    background: var(--color-border);
  }

  .empty-state {
    padding: 24px;
    text-align: center;
    color: var(--color-text-muted);
  }
</style>
