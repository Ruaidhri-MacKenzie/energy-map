<script lang="ts">
  import { getLayerState } from '$lib/stores/layers.svelte';
  import { onMount } from 'svelte';

  interface SearchResult {
    layerName: string;
    featureName: string;
    feature: GeoJSON.Feature;
    layerId: number;
  }

  interface Props {
    onFlyTo?: (feature: GeoJSON.Feature) => void;
    onMounted?: (api: { focus: () => void }) => void;
  }

  let { onFlyTo, onMounted }: Props = $props();

  let query = $state('');
  let results = $state<SearchResult[]>([]);
  let isOpen = $state(false);
  let inputRef: HTMLInputElement;

  onMount(() => {
    onMounted?.({ focus: () => inputRef?.focus() });
  });

  // Perform search across active layers' features
  function search(q: string) {
    if (!q.trim()) {
      results = [];
      return;
    }

    const state = getLayerState();
    const searchResults: SearchResult[] = [];
    const lowerQ = q.toLowerCase();

    for (const [layerId, geoJsonLayer] of state.layerObjects.entries()) {
      const layer = state.layers.find(l => l.id === layerId);
      if (!layer) continue;

      geoJsonLayer.eachLayer((featureLayer: any) => {
        const feature = featureLayer.feature as GeoJSON.Feature;
        if (!feature?.properties) return;

        // Search across all property values
        const match = Object.values(feature.properties).some(val =>
          String(val).toLowerCase().includes(lowerQ)
        );

        if (match) {
          searchResults.push({
            layerName: layer.name,
            featureName: feature.properties.name || 'Unnamed Feature',
            feature,
            layerId,
          });
        }
      });
    }

    results = searchResults.slice(0, 10); // Limit results
  }

  function handleInput(e: Event) {
    query = (e.target as HTMLInputElement).value;
    search(query);
    isOpen = results.length > 0;
  }

  function handleSelect(result: SearchResult) {
    onFlyTo?.(result.feature);
    isOpen = false;
    query = result.featureName;
  }

  function handleClear() {
    query = '';
    results = [];
    isOpen = false;
    inputRef?.focus();
  }

  function handleBlur() {
    // Delay to allow click on results
    setTimeout(() => { isOpen = false; }, 200);
  }

  function handleFocus() {
    if (results.length > 0) isOpen = true;
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      isOpen = false;
      inputRef?.blur();
    }
  }
</script>

<div class="search-bar">
  <div class="search-input-wrapper">
    <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
    <input
      bind:this={inputRef}
      type="text"
      placeholder="Search features..."
      value={query}
      oninput={handleInput}
      onfocus={handleFocus}
      onblur={handleBlur}
      onkeydown={handleKeydown}
      aria-label="Search features"
      aria-expanded={isOpen}
      aria-controls="search-results-list"
      role="combobox"
      autocomplete="off"
    />
    {#if query}
      <button class="clear-btn" onclick={handleClear} aria-label="Clear search">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    {/if}
  </div>

  {#if isOpen && results.length > 0}
    <ul class="search-results" role="listbox" id="search-results-list">
      {#each results as result, i (i)}
        <li role="option" aria-selected="false">
          <button onclick={() => handleSelect(result)}>
            <span class="result-name">{result.featureName}</span>
            <span class="result-layer">{result.layerName}</span>
          </button>
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  .search-bar {
    position: relative;
    width: 100%;
  }

  .search-input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-sm);
    transition: box-shadow var(--transition-fast);
  }

  .search-input-wrapper:focus-within {
    box-shadow: 0 0 0 2px var(--color-primary);
  }

  .search-icon {
    position: absolute;
    left: 12px;
    color: var(--color-text-muted);
    pointer-events: none;
  }

  input {
    width: 100%;
    height: 44px;
    padding: 0 40px;
    border: none;
    background: transparent;
    color: var(--color-text);
    font-size: 1rem;
    outline: none;
    border-radius: var(--radius-md);
  }

  .clear-btn {
    position: absolute;
    right: 8px;
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: none;
    color: var(--color-text-muted);
    cursor: pointer;
    border-radius: 50%;
  }

  .clear-btn:hover {
    background: var(--color-surface-dim);
    color: var(--color-text);
  }

  .search-results {
    position: absolute;
    top: calc(100% + 8px);
    left: 0;
    right: 0;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-md);
    list-style: none;
    margin: 0;
    padding: 8px 0;
    max-height: 300px;
    overflow-y: auto;
  }

  .search-results li {
    margin: 0;
    padding: 0;
  }

  .search-results button {
    width: 100%;
    min-height: 44px;
    padding: 8px 16px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    background: transparent;
    border: none;
    cursor: pointer;
    text-align: left;
    transition: background var(--transition-fast);
  }

  .search-results button:hover,
  .search-results button:focus-visible {
    background: var(--color-surface-dim);
    outline: none;
  }

  .result-name {
    font-weight: 600;
    color: var(--color-text);
    margin-bottom: 2px;
  }

  .result-layer {
    font-size: 0.8rem;
    color: var(--color-text-muted);
  }
</style>
