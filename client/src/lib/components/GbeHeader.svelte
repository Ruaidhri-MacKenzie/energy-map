<script lang="ts">
  import { gbeStore, type DisplayTab } from '$lib/stores/gbe.svelte';

  interface Props {
    onFlyToAberdeen?: () => void;
  }

  let { onFlyToAberdeen }: Props = $props();

  const tabs: { id: DisplayTab; label: string; icon: string }[] = [
    { id: 'map', label: 'Map Explorer', icon: '🗺️' },
    { id: 'projects', label: 'GBE Projects', icon: '⚡' },
    { id: 'impact', label: 'Economic Impact', icon: '📈' },
    { id: 'solar', label: 'Live Solar Feed', icon: '☀️' },
    { id: 'verticals', label: 'Clean Technologies', icon: '🌊' },
    { id: 'about', label: 'About GBE HQ', icon: '🏛️' },
  ];
</script>

<header class="gbe-header" class:touch-scale={gbeStore.touchTableMode}>
  <div class="header-left">
    <button
      type="button"
      class="brand-group"
      onclick={() => gbeStore.setTab('about')}
      aria-label="About GBE Aberdeen HQ"
    >
      <div class="logo-mark">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="12" cy="12" r="10" stroke="#00d26a" stroke-width="2.5" />
          <path d="M12 2L15 9H9L12 2Z" fill="#00d26a" />
          <path d="M22 12L15 15V9L22 12Z" fill="#38bdf8" />
          <path d="M12 22L9 15H15L12 22Z" fill="#00d26a" />
          <path d="M2 12L9 9V15L2 12Z" fill="#38bdf8" />
          <circle cx="12" cy="12" r="3.5" fill="#ffffff" />
        </svg>
      </div>
      <div class="brand-text">
        <div class="brand-title">GREAT BRITISH <span>ENERGY</span></div>
        <div class="brand-subtitle">
          <span class="hq-badge">HQ ABERDEEN</span>
          <span class="sub-text">National Clean Energy Showcase</span>
        </div>
      </div>
    </button>
  </div>

  <!-- Navigation Tabs -->
  <nav class="nav-tabs" aria-label="Showcase Navigation">
    {#each tabs as tab}
      <button
        class="tab-btn"
        class:active={gbeStore.activeTab === tab.id}
        onclick={() => gbeStore.setTab(tab.id)}
      >
        <span class="tab-icon">{tab.icon}</span>
        <span class="tab-label">{tab.label}</span>
      </button>
    {/each}
  </nav>

  <!-- Header Right / Quick Actions -->
  <div class="header-right">
    {#if onFlyToAberdeen}
      <button class="aberdeen-fly-btn" onclick={onFlyToAberdeen} title="Zoom to Aberdeen HQ">
        <span class="pulse-dot"></span>
        <span class="btn-text">Aberdeen HQ</span>
      </button>
    {/if}

    <div class="kiosk-controls">
      <button
        class="icon-btn"
        class:active={gbeStore.isFullscreen}
        onclick={() => gbeStore.toggleFullscreen()}
        title={gbeStore.isFullscreen
          ? 'Exit Fullscreen Kiosk Mode'
          : 'Toggle Fullscreen Kiosk Mode'}
        aria-label={gbeStore.isFullscreen ? 'Exit fullscreen' : 'Toggle fullscreen'}
      >
        {#if gbeStore.isFullscreen}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"
            />
          </svg>
        {:else}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"
            />
          </svg>
        {/if}
      </button>
    </div>
  </div>
</header>

<style>
  .gbe-header {
    height: 68px;
    background: linear-gradient(90deg, #091322 0%, #0d1e38 50%, #091322 100%);
    border-bottom: 1px solid rgba(0, 210, 106, 0.25);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    color: #ffffff;
    z-index: 1000;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
    user-select: none;
    flex-shrink: 0;
  }

  .gbe-header.touch-scale {
    height: 76px;
  }

  .header-left {
    display: flex;
    align-items: center;
  }

  .brand-group {
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    padding: 6px 10px;
    border-radius: 8px;
    transition: background 0.2s ease;
  }

  .brand-group:hover {
    background: rgba(255, 255, 255, 0.05);
  }

  .logo-mark {
    display: flex;
    align-items: center;
    justify-content: center;
    filter: drop-shadow(0 0 8px rgba(0, 210, 106, 0.5));
  }

  .brand-title {
    font-size: 1.05rem;
    font-weight: 800;
    letter-spacing: 1px;
    color: #ffffff;
    line-height: 1.1;
  }

  .brand-title span {
    color: #00d26a;
  }

  .brand-subtitle {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
  }

  .hq-badge {
    background: linear-gradient(135deg, #00d26a 0%, #059669 100%);
    color: #061912;
    font-size: 0.65rem;
    font-weight: 800;
    padding: 1px 6px;
    border-radius: 4px;
    letter-spacing: 0.5px;
  }

  .sub-text {
    font-size: 0.72rem;
    color: #94a3b8;
    font-weight: 500;
  }

  .nav-tabs {
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(15, 23, 42, 0.6);
    padding: 4px;
    border-radius: 30px;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .tab-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    background: transparent;
    border: none;
    color: #94a3b8;
    font-size: 0.88rem;
    font-weight: 600;
    padding: 8px 16px;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    white-space: nowrap;
  }

  .touch-scale .tab-btn {
    padding: 10px 18px;
    font-size: 0.95rem;
  }

  .tab-btn:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.08);
  }

  .tab-btn.active {
    background: linear-gradient(135deg, #00d26a 0%, #0284c7 100%);
    color: #ffffff;
    box-shadow: 0 2px 10px rgba(0, 210, 106, 0.35);
  }

  .tab-icon {
    font-size: 1rem;
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .aberdeen-fly-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(0, 210, 106, 0.12);
    border: 1px solid rgba(0, 210, 106, 0.4);
    color: #34d399;
    font-size: 0.82rem;
    font-weight: 700;
    padding: 7px 14px;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .aberdeen-fly-btn:hover {
    background: rgba(0, 210, 106, 0.25);
    color: #ffffff;
    border-color: #00d26a;
    box-shadow: 0 0 12px rgba(0, 210, 106, 0.4);
  }

  .pulse-dot {
    width: 8px;
    height: 8px;
    background: #00d26a;
    border-radius: 50%;
    box-shadow: 0 0 8px rgba(0, 210, 106, 0.9);
    flex-shrink: 0;
  }

  .kiosk-controls {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .icon-btn {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: #cbd5e1;
    width: 38px;
    height: 38px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .touch-scale .icon-btn {
    width: 44px;
    height: 44px;
  }

  .icon-btn:hover {
    background: rgba(255, 255, 255, 0.15);
    color: #ffffff;
  }

  .icon-btn.active {
    background: rgba(0, 210, 106, 0.2);
    border-color: #00d26a;
    color: #00d26a;
    box-shadow: 0 0 10px rgba(0, 210, 106, 0.3);
  }

  @media (max-width: 1100px) {
    .brand-subtitle .sub-text {
      display: none;
    }
    .tab-label {
      display: none;
    }
    .tab-btn {
      padding: 8px 12px;
    }
  }

  @media (max-width: 768px) {
    .gbe-header {
      padding: 0 12px;
      height: 60px;
    }
    .aberdeen-fly-btn .btn-text {
      display: none;
    }
  }
</style>
