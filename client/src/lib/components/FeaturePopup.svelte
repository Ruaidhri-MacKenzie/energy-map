<script lang="ts">
  interface Props {
    feature: GeoJSON.Feature | null;
    onClose: () => void;
  }

  let { feature, onClose }: Props = $props();

  // Format property keys: snake_case -> Title Case
  function formatKey(key: string): string {
    return key
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  // Format property values
  function formatValue(value: unknown): string {
    if (value === null || value === undefined) return '—';
    if (typeof value === 'number') return value.toLocaleString();
    return String(value);
  }
</script>

{#if feature}
  <div class="feature-popup" role="dialog" aria-label="Feature details">
    <div class="popup-header">
      <h3>{feature.properties?.name || 'Feature Details'}</h3>
      <button class="close-btn" onclick={onClose} aria-label="Close">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
    <div class="popup-body">
      <table class="properties-table">
        <tbody>
          {#each Object.entries(feature.properties || {}) as [key, value] (key)}
            {#if key !== 'name'}
              <tr>
                <td class="prop-key">{formatKey(key)}</td>
                <td class="prop-value">{formatValue(value)}</td>
              </tr>
            {/if}
          {/each}
        </tbody>
      </table>
    </div>
  </div>
{/if}

<style>
  .feature-popup {
    background-color: var(--color-surface);
    color: var(--color-text);
    border-radius: var(--radius-md);
    display: flex;
    flex-direction: column;
    max-width: 320px;
    max-height: 400px;
    width: 100%;
    overflow: hidden;
  }
  
  .popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    border-bottom: 1px solid var(--color-border);
    background-color: var(--color-surface-dim);
  }
  
  .popup-header h3 {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 600;
  }
  
  .close-btn {
    background: none;
    border: none;
    cursor: pointer;
    color: var(--color-text-muted);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4px;
    border-radius: var(--radius-sm);
  }
  
  .close-btn:hover {
    background-color: var(--color-border);
    color: var(--color-text);
  }
  
  .popup-body {
    padding: 0;
    overflow-y: auto;
  }
  
  .properties-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
  }
  
  .properties-table tr:nth-child(even) {
    background-color: var(--color-surface-dim);
  }
  
  .properties-table td {
    padding: 10px 16px;
    border-bottom: 1px solid var(--color-border);
  }
  
  .prop-key {
    font-weight: 500;
    color: var(--color-text-muted);
    width: 40%;
    vertical-align: top;
  }
  
  .prop-value {
    color: var(--color-text);
    word-break: break-word;
  }
</style>
