<script lang="ts">
  import { BASEMAP_LIST } from '$lib/utils/basemaps';

  interface Props {
    selectedBasemap: string;
    onSelectBasemap: (basemapId: string) => void;
  }

  let { selectedBasemap, onSelectBasemap }: Props = $props();
  let isOpen = $state(false);

  function handleSelect(id: string) {
    onSelectBasemap(id);
    isOpen = false;
  }

  function handleToggle() {
    isOpen = !isOpen;
  }
</script>

<div class="basemap-selector-container">
  {#if isOpen}
    <div class="basemap-popover" role="region" aria-label="Select Basemap Type">
      <div class="popover-header">
        <h4>Map Type</h4>
        <button
          class="popover-close"
          onclick={() => {
            isOpen = false;
          }}
          aria-label="Close"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
      <div class="basemap-grid">
        {#each BASEMAP_LIST as bm (bm.id)}
          <button
            class="basemap-card"
            class:selected={selectedBasemap === bm.id}
            onclick={() => handleSelect(bm.id)}
            type="button"
            aria-pressed={selectedBasemap === bm.id}
          >
            <div class="preview-box preview-{bm.id}">
              {#if selectedBasemap === bm.id}
                <div class="check-badge">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="3"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              {/if}
            </div>
            <div class="basemap-meta">
              <span class="bm-name">{bm.name}</span>
              <span class="bm-desc">{bm.description}</span>
            </div>
          </button>
        {/each}
      </div>
    </div>
  {/if}

  <button
    class="basemap-toggle-btn"
    class:active={isOpen}
    onclick={handleToggle}
    aria-expanded={isOpen}
    aria-label="Change base map type"
    title="Change map style"
    type="button"
  >
    <!-- Layers / Map style icon -->
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  </button>
</div>

<style>
  .basemap-selector-container {
    position: relative;
    display: inline-block;
  }

  .basemap-toggle-btn {
    width: 44px;
    height: 44px;
    border-radius: var(--radius-md, 8px);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    box-shadow: var(--shadow-md);
    color: var(--color-text);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all var(--transition-fast);
  }

  .basemap-toggle-btn:hover,
  .basemap-toggle-btn.active {
    background: var(--color-surface-dim);
    color: var(--color-primary);
    border-color: var(--color-primary);
  }

  .basemap-popover {
    position: absolute;
    bottom: calc(100% + 12px);
    left: 0;
    width: 320px;
    max-width: 90vw;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-lg);
    z-index: 1001;
    overflow: hidden;
    animation: fadeIn 0.2s ease;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .popover-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 14px;
    border-bottom: 1px solid var(--color-border);
    background: var(--color-surface-dim);
  }

  .popover-header h4 {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 700;
    color: var(--color-text);
  }

  .popover-close {
    background: transparent;
    border: none;
    cursor: pointer;
    color: var(--color-text-muted);
    padding: 4px;
    border-radius: var(--radius-sm);
    display: flex;
    align-items: center;
  }

  .popover-close:hover {
    color: var(--color-text);
  }

  .basemap-grid {
    display: flex;
    flex-direction: column;
    max-height: 380px;
    overflow-y: auto;
    padding: 6px;
    gap: 4px;
  }

  .basemap-card {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 10px;
    border-radius: var(--radius-sm);
    background: transparent;
    border: 1px solid transparent;
    cursor: pointer;
    text-align: left;
    transition: all var(--transition-fast);
  }

  .basemap-card:hover {
    background: var(--color-surface-dim);
  }

  .basemap-card.selected {
    background: rgba(59, 130, 246, 0.08);
    border-color: var(--color-primary);
  }

  .preview-box {
    width: 44px;
    height: 44px;
    border-radius: 6px;
    flex-shrink: 0;
    position: relative;
    border: 1px solid rgba(0, 0, 0, 0.15);
    background-size: cover;
    background-position: center;
  }

  /* Distinct visual style palettes for thumbnail preview */
  .preview-default {
    background: linear-gradient(135deg, #aad3df 50%, #191a1a 50%);
  }
  .preview-osm {
    background: #aad3df;
    border-color: #8cbac9;
  }
  .preview-satellite {
    background: #1e3a24;
    border-color: #122416;
  }
  .preview-esri_light {
    background: #f2f3f4;
    border-color: #d1d5db;
  }
  .preview-esri_dark {
    background: #181c24;
    border-color: #0f1218;
  }
  .preview-topo {
    background: #cbe6a3;
    border-color: #a4c975;
  }

  .check-badge {
    position: absolute;
    bottom: -4px;
    right: -4px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--color-primary);
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: var(--shadow-sm);
  }

  .basemap-meta {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }

  .bm-name {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--color-text);
  }

  .bm-desc {
    font-size: 0.75rem;
    color: var(--color-text-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>
