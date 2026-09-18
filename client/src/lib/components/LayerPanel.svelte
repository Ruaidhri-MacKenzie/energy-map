<script lang="ts">
  import type { Layer } from '$lib/utils/api';
  import LayerItem from './LayerItem.svelte';

  interface Props {
    layers: Layer[];
    activeLayers: Set<number>;
    onToggleLayer: (layerId: number) => void;
    onResetMap?: () => void;
  }

  let {
    layers,
    activeLayers,
    onToggleLayer,
    onResetMap,
  }: Props = $props();

  let panelContentEl = $state<HTMLDivElement | null>(null);

  export function scrollToTop() {
    if (panelContentEl) {
      panelContentEl.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleReset() {
    scrollToTop();
    onResetMap?.();
  }
</script>

<aside class="layer-panel" role="navigation" aria-label="Data Layers">
  <div class="panel-header">
    <div class="header-title-block">
      <h2>Data Layers</h2>
    </div>
    <div class="header-actions">
      {#if onResetMap}
        <button
          class="reset-btn"
          onclick={handleReset}
          aria-label="Reset map to initial state"
          title="Reset map view and visible layers to initial state"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          <span>Reset Map</span>
        </button>
      {/if}
    </div>
  </div>

  <div class="panel-content" bind:this={panelContentEl}>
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
    padding: 12px 16px;
    border-bottom: 1px solid var(--color-border);
    flex-shrink: 0;
  }

  .header-title-block {
    display: flex;
    align-items: baseline;
    gap: 8px;
  }

  .header-title-block h2 {
    font-size: 1rem;
    font-weight: 700;
    margin: 0;
    color: var(--color-text);
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .reset-btn {
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 4px 8px;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--color-text-muted);
    background: transparent;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    cursor: pointer;
    transition: all var(--transition-fast);
  }

  .reset-btn:hover {
    color: var(--color-primary);
    border-color: var(--color-primary);
    background: rgba(59, 130, 246, 0.05);
  }

  .reset-btn:active {
    transform: scale(0.97);
  }

  .panel-content {
    flex: 1;
    overflow-y: auto;
    scroll-behavior: smooth;
  }

  .empty-state {
    padding: 24px;
    text-align: center;
    color: var(--color-text-muted);
  }
</style>
