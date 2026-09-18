<script lang="ts">
  import { base } from '$app/paths';
  import { gbeStore, type DisplayTab } from '$lib/stores/gbe.svelte';

  interface Props {
    onFlyToAberdeen?: () => void;
  }

  let { onFlyToAberdeen }: Props = $props();

  const tabs: { id: DisplayTab; label: string; icon: string }[] = [
    { id: 'map', label: 'Map Explorer', icon: '🗺️' },
    { id: 'projects', label: 'GBE Projects', icon: '⚡' },
    { id: 'impact', label: 'Economic Impact', icon: '📈' },
    { id: 'solar', label: 'Solar Programme', icon: '☀️' },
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
      <div class="logo-pill">
        <img
          src="{base}/brand/gbe-logo-colour.png"
          alt="Great British Energy"
          class="official-gbe-logo"
        />
      </div>
      <span class="hq-badge">HQ ABERDEEN</span>
    </button>
  </div>

  <!-- Navigation Tabs -->
  <nav class="nav-tabs" aria-label="Showcase Navigation">
    {#each tabs as tab}
      <button
        class="tab-btn"
        class:active={gbeStore.activeTab === tab.id}
        onclick={() => gbeStore.setTab(tab.id)}
        title={tab.label}
        aria-label={tab.label}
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

    <button
      class="fullscreen-btn"
      class:active={gbeStore.isFullscreen}
      onclick={() => gbeStore.toggleFullscreen()}
      title={gbeStore.isFullscreen
        ? 'Exit Fullscreen Kiosk Mode (F11)'
        : 'Enter Fullscreen Kiosk Mode (F11)'}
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
          stroke-linecap="round"
          stroke-linejoin="round"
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
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path
            d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"
          />
        </svg>
      {/if}
    </button>
  </div>
</header>

<style>
  .gbe-header {
    height: 74px;
    background: linear-gradient(90deg, #001738 0%, #002e6c 50%, #001738 100%);
    border-bottom: 1px solid rgba(80, 176, 191, 0.3);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 0 20px;
    color: #ffffff;
    z-index: 1000;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.45);
    user-select: none;
    flex-shrink: 0;
    width: 100%;
    box-sizing: border-box;
  }

  .gbe-header.touch-scale {
    height: 84px;
    padding: 0 24px;
    gap: 20px;
  }

  .header-left {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }

  .brand-group {
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 8px;
    transition: background 0.2s ease;
  }

  .touch-scale .brand-group {
    gap: 12px;
    padding: 6px 10px;
  }

  .brand-group:hover {
    background: rgba(255, 255, 255, 0.06);
  }

  .logo-pill {
    display: flex;
    align-items: center;
    justify-content: center;
    background: #ffffff;
    padding: 5px 12px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    flex-shrink: 0;
  }

  .touch-scale .logo-pill {
    padding: 6px 14px;
  }

  .official-gbe-logo {
    height: 32px;
    width: auto;
    display: block;
    object-fit: contain;
  }

  .touch-scale .official-gbe-logo {
    height: 36px;
  }

  .hq-badge {
    background: #4ca45d;
    color: #ffffff;
    font-size: 0.72rem;
    font-weight: 800;
    padding: 4px 8px;
    border-radius: 4px;
    letter-spacing: 0.5px;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .touch-scale .hq-badge {
    font-size: 0.78rem;
    padding: 5px 10px;
  }

  .nav-tabs {
    display: flex;
    align-items: center;
    gap: 4px;
    background: rgba(0, 20, 50, 0.7);
    padding: 3px 4px;
    border-radius: 26px;
    border: 1px solid rgba(80, 176, 191, 0.25);
    flex: 1 1 auto;
    max-width: 940px;
    min-width: 0;
  }

  .touch-scale .nav-tabs {
    padding: 4px 6px;
    gap: 5px;
    border-radius: 28px;
    max-width: 1040px;
  }

  .tab-btn {
    flex: 1 1 0;
    min-width: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    background: transparent;
    border: none;
    color: #cbd5e1;
    font-size: 0.72rem;
    font-weight: 600;
    padding: 5px 4px;
    height: 32px;
    border-radius: 16px;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    white-space: nowrap;
    text-align: center;
    letter-spacing: 0.1px;
  }

  .touch-scale .tab-btn {
    padding: 6px 6px;
    height: 36px;
    font-size: 0.76rem;
    border-radius: 18px;
    gap: 5px;
  }

  .tab-btn:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.08);
  }

  .tab-btn.active {
    background: #4ca45d;
    color: #ffffff;
    font-weight: 700;
    box-shadow: 0 2px 10px rgba(76, 164, 93, 0.4);
  }

  .tab-icon {
    font-size: 0.88rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .touch-scale .tab-icon {
    font-size: 0.94rem;
  }

  .tab-label {
    display: inline;
    white-space: nowrap;
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  .touch-scale .header-right {
    gap: 12px;
  }

  .aberdeen-fly-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(76, 164, 93, 0.15);
    border: 1.5px solid rgba(76, 164, 93, 0.5);
    color: #4ca45d;
    font-size: 0.84rem;
    font-weight: 700;
    padding: 0 16px;
    height: 40px;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.2s ease;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .touch-scale .aberdeen-fly-btn {
    height: 44px;
    padding: 0 16px;
    font-size: 0.9rem;
    border-radius: 22px;
  }

  .aberdeen-fly-btn:hover {
    background: rgba(76, 164, 93, 0.25);
    color: #ffffff;
    border-color: #4ca45d;
    box-shadow: 0 0 12px rgba(76, 164, 93, 0.4);
  }

  .pulse-dot {
    width: 8px;
    height: 8px;
    background: #4ca45d;
    border-radius: 50%;
    box-shadow: 0 0 8px rgba(76, 164, 93, 0.9);
    flex-shrink: 0;
  }

  .touch-scale .pulse-dot {
    width: 9px;
    height: 9px;
  }

  .fullscreen-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.18);
    color: #cbd5e1;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    flex-shrink: 0;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  }

  .touch-scale .fullscreen-btn {
    width: 44px;
    height: 44px;
    border-radius: 12px;
  }

  .fullscreen-btn:hover {
    background: rgba(255, 255, 255, 0.16);
    border-color: rgba(80, 176, 191, 0.5);
    color: #ffffff;
    box-shadow: 0 0 10px rgba(80, 176, 191, 0.3);
  }

  .fullscreen-btn.active {
    background: rgba(76, 164, 93, 0.25);
    border-color: #4ca45d;
    color: #4ca45d;
    box-shadow: 0 0 10px rgba(76, 164, 93, 0.3);
  }

  @media (max-width: 800px) {
    .aberdeen-fly-btn .btn-text {
      display: none;
    }
    .aberdeen-fly-btn {
      padding: 0;
      width: 40px;
      justify-content: center;
    }
    .touch-scale .aberdeen-fly-btn {
      width: 44px;
      padding: 0;
    }
  }

  @media (max-width: 600px) {
    .gbe-header {
      padding: 0 10px;
      height: 64px;
      gap: 8px;
    }
    .gbe-header.touch-scale {
      height: 70px;
      padding: 0 12px;
      gap: 10px;
    }
    .tab-btn {
      padding: 6px 10px;
      font-size: 0.82rem;
    }
  }
</style>
