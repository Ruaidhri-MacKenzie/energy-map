<script lang="ts">
  import { onMount } from 'svelte';
  import type { Snippet } from 'svelte';

  interface Props {
    title?: string;
    children: Snippet;
  }

  let { title = 'Layers', children }: Props = $props();

  // Snap points as percentages of viewport height
  const SNAP_PEEK = 80; // px from bottom
  const SNAP_HALF = 0.5; // fraction of vh
  const SNAP_FULL = 0.9; // fraction of vh

  let currentSnap = $state<'peek' | 'half' | 'full'>('peek');
  let sheetHeight = $state(SNAP_PEEK);
  let isDragging = $state(false);
  let startY = 0;
  let startHeight = 0;

  function getHeightForSnap(snap: 'peek' | 'half' | 'full'): number {
    if (typeof window === 'undefined') return SNAP_PEEK;
    if (snap === 'peek') return SNAP_PEEK;
    if (snap === 'half') return window.innerHeight * SNAP_HALF;
    return window.innerHeight * SNAP_FULL;
  }

  function handleTouchStart(e: TouchEvent) {
    isDragging = true;
    startY = e.touches[0].clientY;
    startHeight = sheetHeight;
  }

  function handleTouchMove(e: TouchEvent) {
    if (!isDragging) return;
    e.preventDefault();
    const currentY = e.touches[0].clientY;
    const deltaY = startY - currentY;
    
    const maxHeight = getHeightForSnap('full');
    let newHeight = startHeight + deltaY;
    if (newHeight > maxHeight + 50) newHeight = maxHeight + 50;
    if (newHeight < SNAP_PEEK - 50) newHeight = SNAP_PEEK - 50;
    
    sheetHeight = newHeight;
  }

  function handleTouchEnd(e: TouchEvent) {
    if (!isDragging) return;
    isDragging = false;
    
    const hHalf = getHeightForSnap('half');
    const hFull = getHeightForSnap('full');
    const hPeek = SNAP_PEEK;

    const distPeek = Math.abs(sheetHeight - hPeek);
    const distHalf = Math.abs(sheetHeight - hHalf);
    const distFull = Math.abs(sheetHeight - hFull);

    if (distPeek < distHalf && distPeek < distFull) {
      currentSnap = 'peek';
    } else if (distHalf < distPeek && distHalf < distFull) {
      currentSnap = 'half';
    } else {
      currentSnap = 'full';
    }
    
    sheetHeight = getHeightForSnap(currentSnap);
  }

  onMount(() => {
    sheetHeight = getHeightForSnap(currentSnap);
    
    const handleResize = () => {
      if (!isDragging) sheetHeight = getHeightForSnap(currentSnap);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  });
</script>

<div class="bottom-sheet" class:dragging={isDragging} style:height="{sheetHeight}px">
  <div 
    class="sheet-handle" 
    role="button" 
    tabindex="0" 
    aria-label="Drag to resize"
    ontouchstart={handleTouchStart}
    ontouchmove={handleTouchMove}
    ontouchend={handleTouchEnd}
  >
    <div class="handle-bar"></div>
    {#if title}
      <span class="sheet-title">{title}</span>
    {/if}
  </div>
  <div class="sheet-content">
    {@render children()}
  </div>
</div>

<style>
  .bottom-sheet {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    background: var(--color-surface, #fff);
    border-radius: var(--radius-lg, 16px) var(--radius-lg, 16px) 0 0;
    box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    display: flex;
    flex-direction: column;
    transition: height 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
    will-change: height;
  }

  .bottom-sheet.dragging {
    transition: none;
  }

  .sheet-handle {
    padding: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    touch-action: none;
    cursor: grab;
  }
  
  .sheet-handle:active {
    cursor: grabbing;
  }

  .handle-bar {
    width: 40px;
    height: 4px;
    background: #ccc;
    border-radius: 2px;
    margin-bottom: 8px;
  }

  .sheet-title {
    font-weight: 600;
    font-size: 1rem;
    color: var(--color-text);
  }

  .sheet-content {
    flex: 1;
    overflow-y: auto;
    padding-bottom: env(safe-area-inset-bottom);
  }
</style>
