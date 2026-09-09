<script lang="ts">
  import { gbeStore } from '$lib/stores/gbe.svelte';
</script>

<div class="solar-feed-container" class:touch-scale={gbeStore.touchTableMode}>
  <div class="no-data-panel">
    <div class="icon">☀️</div>
    <h2>Solar on Schools &amp; Hospitals Programme</h2>
    <p class="description">
      This section is reserved for live telemetry from public estate rooftop solar PV and smart
      battery storage across NHS trusts and schools nationwide.
    </p>
    <div class="notice">
      <span class="notice-icon">ℹ️</span>
      <span
        >No live solar data is currently available. Real-time telemetry will be displayed here once
        connected to verified monitoring systems.</span
      >
    </div>
  </div>
</div>

<style>
  .solar-feed-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    background: #091322;
    color: #ffffff;
    padding: 28px 40px;
  }

  .no-data-panel {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    max-width: 560px;
  }

  .icon {
    font-size: 3rem;
    margin-bottom: 16px;
    opacity: 0.5;
  }

  h2 {
    font-size: 1.7rem;
    font-weight: 800;
    margin: 0 0 12px 0;
  }

  .description {
    color: #94a3b8;
    font-size: 0.95rem;
    line-height: 1.6;
    margin: 0 0 24px 0;
  }

  .notice {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    padding: 16px 20px;
    font-size: 0.88rem;
    color: #cbd5e1;
    line-height: 1.5;
    text-align: left;
  }

  .notice-icon {
    font-size: 1.1rem;
    flex-shrink: 0;
    margin-top: 1px;
  }
</style>
