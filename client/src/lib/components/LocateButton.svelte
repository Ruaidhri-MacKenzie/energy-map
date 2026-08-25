<script lang="ts">
  interface Props {
    map: any; // Leaflet map instance
    L: any;   // Leaflet library
  }

  let { map, L }: Props = $props();

  let locating = $state(false);
  let locationMarker: any = null;
  let accuracyCircle: any = null;
  let error = $state<string | null>(null);

  function handleLocate() {
    if (!map || !L) return;
    locating = true;
    error = null;

    map.locate({ setView: true, maxZoom: 14 });

    map.once('locationfound', (e: any) => {
      locating = false;

      // Remove previous markers
      if (locationMarker) map.removeLayer(locationMarker);
      if (accuracyCircle) map.removeLayer(accuracyCircle);

      // Add accuracy circle
      accuracyCircle = L.circle(e.latlng, {
        radius: e.accuracy / 2,
        color: '#3b82f6',
        fillColor: '#3b82f6',
        fillOpacity: 0.15,
        weight: 1,
      }).addTo(map);

      // Add location marker
      locationMarker = L.circleMarker(e.latlng, {
        radius: 8,
        fillColor: '#3b82f6',
        color: '#ffffff',
        weight: 3,
        fillOpacity: 1,
      }).addTo(map);
    });

    map.once('locationerror', (e: any) => {
      locating = false;
      error = e.message;
      setTimeout(() => { error = null; }, 3000);
    });
  }
</script>

<button
  class="locate-btn"
  class:locating
  onclick={handleLocate}
  aria-label="Find my location"
  title="Find my location"
  disabled={locating}
>
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <!-- Crosshair icon -->
    <circle cx="12" cy="12" r="4"/>
    <line x1="12" y1="2" x2="12" y2="6"/>
    <line x1="12" y1="18" x2="12" y2="22"/>
    <line x1="2" y1="12" x2="6" y2="12"/>
    <line x1="18" y1="12" x2="22" y2="12"/>
  </svg>
</button>

{#if error}
  <div class="locate-error" role="alert">{error}</div>
{/if}

<style>
  .locate-btn {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    box-shadow: var(--shadow-sm);
    color: var(--color-text);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all var(--transition-fast);
  }

  .locate-btn:hover {
    background: var(--color-surface-dim);
    color: var(--color-primary);
  }

  .locate-btn:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }

  .locating {
    animation: pulse 1.5s infinite;
    color: var(--color-primary);
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4);
    }
    70% {
      box-shadow: 0 0 0 10px rgba(59, 130, 246, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
    }
  }

  .locate-error {
    position: absolute;
    bottom: calc(100% + 8px);
    right: 0;
    background: var(--color-surface);
    color: #ef4444; /* red-500 */
    padding: 8px 12px;
    border-radius: var(--radius-sm);
    box-shadow: var(--shadow-md);
    font-size: 0.875rem;
    white-space: nowrap;
    border: 1px solid var(--color-border);
    pointer-events: none;
  }
</style>
