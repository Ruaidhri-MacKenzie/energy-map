import type { Map as LeafletMap } from 'leaflet';

export interface KeyboardConfig {
  map: LeafletMap;
  onToggleLayerPanel?: () => void;
  onFocusSearch?: () => void;
  onCloseAll?: () => void;
}

let cleanup: (() => void) | null = null;

export function initKeyboardShortcuts(config: KeyboardConfig): () => void {
  const { map, onToggleLayerPanel, onFocusSearch, onCloseAll } = config;
  const PAN_DELTA = 100; // pixels

  const handler = (e: KeyboardEvent) => {
    // Don't capture when typing in input/textarea
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    switch (e.key) {
      case 'ArrowUp':
        map.panBy([0, -PAN_DELTA]);
        e.preventDefault();
        break;
      case 'ArrowDown':
        map.panBy([0, PAN_DELTA]);
        e.preventDefault();
        break;
      case 'ArrowLeft':
        map.panBy([-PAN_DELTA, 0]);
        e.preventDefault();
        break;
      case 'ArrowRight':
        map.panBy([PAN_DELTA, 0]);
        e.preventDefault();
        break;
      case '+':
      case '=':
        map.zoomIn();
        e.preventDefault();
        break;
      case '-':
        map.zoomOut();
        e.preventDefault();
        break;
      case 'l':
      case 'L':
        onToggleLayerPanel?.();
        e.preventDefault();
        break;
      case 'Escape':
        onCloseAll?.();
        e.preventDefault();
        break;
      case '/':
        onFocusSearch?.();
        e.preventDefault();
        break;
    }
  };

  document.addEventListener('keydown', handler);

  cleanup = () => document.removeEventListener('keydown', handler);
  return cleanup;
}

export function destroyKeyboardShortcuts() {
  cleanup?.();
  cleanup = null;
}
