<script lang="ts">
  import type { Layer } from '$lib/utils/api';

  interface Props {
    layer: Layer;
    active: boolean;
    onToggle: (layerId: number) => void;
  }

  let { layer, active, onToggle }: Props = $props();

  const swatchColor = $derived(
    String(
      (layer.style_config?.color && layer.style_config.color !== '#003479'
        ? layer.style_config.color
        : layer.style_config?.fillColor) ||
      layer.style_config?.fillColor ||
      layer.style_config?.color ||
      '#3b82f6'
    )
  );
</script>

<div class="layer-item" class:active>
  <button
    type="button"
    class="layer-toggle-btn"
    onclick={() => onToggle(layer.id)}
    aria-pressed={active}
    aria-label={`${active ? 'Hide' : 'Show'} ${layer.name} layer on map`}
  >
    <div class="visibility-indicator" class:visible={active}>
      {#if active}
        <!-- Eye Open Icon (Visible) -->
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
          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      {:else}
        <!-- Eye Off Icon (Hidden) -->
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
          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
          <line x1="2" y1="2" x2="22" y2="22" />
        </svg>
      {/if}
    </div>

    <span class="color-swatch" style:background-color={swatchColor}></span>

    <div class="layer-info">
      <div class="layer-header-row">
        <span class="layer-name">{layer.name}</span>
      </div>
      {#if layer.description}
        <span class="layer-description">{layer.description}</span>
      {/if}
    </div>
  </button>
</div>

<style>
  .layer-item {
    display: flex;
    flex-direction: column;
    border-bottom: 1px solid var(--color-border);
    transition: background-color var(--transition-fast, 0.15s ease);
  }

  .layer-toggle-btn {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 14px 16px;
    cursor: pointer;
    min-height: 52px;
    width: 100%;
    text-align: left;
    background: transparent;
    border: none;
    transition: background-color var(--transition-fast, 0.15s ease);
  }

  :global(body.input-mouse) .layer-toggle-btn:hover {
    background-color: var(--color-surface-dim);
  }

  .layer-item.active {
    background-color: rgba(59, 130, 246, 0.04);
  }

  .visibility-indicator {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: var(--radius-sm);
    color: var(--color-text-muted);
    background: var(--color-surface-dim);
    flex-shrink: 0;
    margin-top: 2px;
    transition: all var(--transition-fast);
  }

  .visibility-indicator.visible {
    color: var(--color-primary);
    background: rgba(59, 130, 246, 0.12);
  }

  .color-swatch {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    flex-shrink: 0;
    margin-top: 9px;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.15) inset;
  }

  .layer-info {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    gap: 2px;
  }

  .layer-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .layer-name {
    font-weight: 600;
    font-size: 0.95rem;
    color: var(--color-text);
  }

  .layer-description {
    font-size: 0.8rem;
    color: var(--color-text-muted);
    line-height: 1.3;
  }
</style>
