/**
 * Detects active input mode (touch, mouse, keyboard) and applies
 * a CSS class to the body for mode-specific styling.
 */
export type InputMode = 'touch' | 'mouse' | 'keyboard';

let currentMode: InputMode = 'mouse';

export function initInputDetection(): () => void {
  const setMode = (mode: InputMode) => {
    if (mode === currentMode) return;
    currentMode = mode;
    document.body.classList.remove('input-touch', 'input-mouse', 'input-keyboard');
    document.body.classList.add(`input-${mode}`);
  };

  const onTouchStart = () => setMode('touch');
  const onMouseMove = () => setMode('mouse');
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Tab') setMode('keyboard');
  };

  // Set initial mode
  if ('ontouchstart' in window) {
    setMode('touch');
  } else {
    setMode('mouse');
  }

  document.addEventListener('touchstart', onTouchStart, { passive: true });
  document.addEventListener('mousemove', onMouseMove, { passive: true });
  document.addEventListener('keydown', onKeyDown, { passive: true });

  // Return cleanup function
  return () => {
    document.removeEventListener('touchstart', onTouchStart);
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('keydown', onKeyDown);
  };
}

export function getInputMode(): InputMode {
  return currentMode;
}
