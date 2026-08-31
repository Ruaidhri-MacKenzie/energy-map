<script lang="ts">
  import { gbeStore } from '$lib/stores/gbe.svelte';
  import type { GbeLiveSolarSite } from '$lib/utils/gbeData';

  let filterType = $state<'all' | 'school' | 'hospital'>('all');

  let filteredSites = $derived(
    gbeStore.solarSites.filter(s => {
      if (filterType === 'all') return true;
      return s.facility_type === filterType;
    })
  );
</script>

<div class="solar-feed-container" class:touch-scale={gbeStore.touchTableMode}>
  <!-- Telemetry Headline Banner -->
  <div class="telemetry-top">
    <div class="top-title-group">
      <div class="live-pill">
        <span class="live-pulse"></span>
        <span>LIVE TELEMETRY FEED</span>
      </div>
      <h2>Solar on Schools & Hospitals Programme</h2>
      <p class="top-sub">
        Real-time telemetry from public estate rooftop solar PV and smart battery storage across NHS trusts and schools nationwide.
      </p>
    </div>

    <!-- Live Counters -->
    <div class="counters-row">
      <div class="telemetry-card green">
        <div class="card-icon">☀️</div>
        <div class="card-meta">
          <div class="val">{gbeStore.solarSummary.total_current_generation_kw.toLocaleString()} kW</div>
          <div class="lbl">Instant Generation</div>
          <div class="sub">{gbeStore.solarSummary.total_capacity_kw.toLocaleString()} kW Installed</div>
        </div>
      </div>

      <div class="telemetry-card blue">
        <div class="card-icon">⚡</div>
        <div class="card-meta">
          <div class="val">{gbeStore.solarSummary.total_daily_kwh.toLocaleString()} kWh</div>
          <div class="lbl">Today's Generation</div>
          <div class="sub">Updated 3s ago</div>
        </div>
      </div>

      <div class="telemetry-card gold">
        <div class="card-icon">💷</div>
        <div class="card-meta">
          <div class="val">£{(gbeStore.solarSummary.total_annual_savings_gbp / 1000).toFixed(0)}k/yr</div>
          <div class="lbl">Public Bill Savings</div>
          <div class="sub">Direct NHS & Education Relief</div>
        </div>
      </div>

      <div class="telemetry-card purple">
        <div class="card-icon">🌲</div>
        <div class="card-meta">
          <div class="val">{Math.round(gbeStore.solarSummary.total_daily_kwh * 0.233).toLocaleString()} kg</div>
          <div class="lbl">CO₂ Abated Today</div>
          <div class="sub">Clean UK Power</div>
        </div>
      </div>
    </div>
  </div>

  <!-- Filter & Site Table -->
  <div class="sites-section">
    <div class="section-bar">
      <div class="bar-title">Active Monitored Facilities ({filteredSites.length})</div>
      <div class="filter-buttons">
        <button
          class="f-btn"
          class:active={filterType === 'all'}
          onclick={() => filterType = 'all'}
        >
          All Facilities
        </button>
        <button
          class="f-btn"
          class:active={filterType === 'school'}
          onclick={() => filterType = 'school'}
        >
          🏫 Schools & Universities
        </button>
        <button
          class="f-btn"
          class:active={filterType === 'hospital'}
          onclick={() => filterType = 'hospital'}
        >
          🏥 NHS Hospitals
        </button>
      </div>
    </div>

    <!-- Facilities Grid -->
    <div class="facility-grid">
      {#each filteredSites as site (site.id)}
        <div class="facility-card">
          <div class="fac-header">
            <div class="fac-type-badge" class:hospital={site.facility_type === 'hospital'}>
              {site.facility_type === 'hospital' ? '🏥 NHS TRUST' : '🏫 EDUCATION'}
            </div>
            <div class="fac-region">{site.region}</div>
          </div>

          <h3 class="fac-name">{site.facility_name}</h3>

          <div class="fac-metrics">
            <div class="f-metric">
              <span class="m-val highlight">{site.current_generation_kw} kW</span>
              <span class="m-lbl">Current Output</span>
            </div>
            <div class="f-metric">
              <span class="m-val">{site.capacity_kw} kW</span>
              <span class="m-lbl">Peak Capacity</span>
            </div>
            <div class="f-metric">
              <span class="m-val">£{(site.annual_bill_savings_gbp / 1000).toFixed(0)}k</span>
              <span class="m-lbl">Est. Savings/yr</span>
            </div>
          </div>

          <div class="fac-footer">
            <span class="telemetry-label">Status</span>
            <div class="status-indicator">
              <span class="dot active"></span>
              <span>Live Telemetry Online</span>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .solar-feed-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #091322;
    color: #ffffff;
    overflow-y: auto;
    padding: 28px 40px;
  }

  .telemetry-top {
    margin-bottom: 28px;
  }

  .live-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(0, 210, 106, 0.15);
    border: 1px solid #00d26a;
    color: #34d399;
    font-size: 0.75rem;
    font-weight: 800;
    padding: 4px 12px;
    border-radius: 20px;
    letter-spacing: 0.8px;
    margin-bottom: 8px;
  }

  .live-pulse {
    width: 8px;
    height: 8px;
    background: #00d26a;
    border-radius: 50%;
    box-shadow: 0 0 8px #00d26a;
  }

  .top-title-group h2 {
    font-size: 1.7rem;
    font-weight: 800;
    margin: 0 0 6px 0;
  }

  .top-sub {
    color: #94a3b8;
    font-size: 0.95rem;
    max-width: 820px;
    margin: 0 0 20px 0;
    line-height: 1.5;
  }

  .counters-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }

  .telemetry-card {
    background: rgba(15, 27, 48, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 18px 20px;
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .telemetry-card.green { border-color: rgba(0, 210, 106, 0.4); }
  .telemetry-card.blue { border-color: rgba(56, 189, 248, 0.4); }
  .telemetry-card.gold { border-color: rgba(251, 191, 36, 0.4); }
  .telemetry-card.purple { border-color: rgba(167, 139, 250, 0.4); }

  .card-icon {
    font-size: 1.8rem;
  }

  .val {
    font-size: 1.45rem;
    font-weight: 900;
    line-height: 1.1;
  }

  .green .val { color: #00d26a; }
  .blue .val { color: #38bdf8; }
  .gold .val { color: #fbbf24; }
  .purple .val { color: #a78bfa; }

  .lbl {
    font-size: 0.82rem;
    font-weight: 700;
    color: #f1f5f9;
    margin-top: 2px;
  }

  .sub {
    font-size: 0.72rem;
    color: #64748b;
  }

  .sites-section {
    padding-bottom: 40px;
  }

  .section-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }

  .bar-title {
    font-size: 1.1rem;
    font-weight: 800;
    color: #ffffff;
  }

  .filter-buttons {
    display: flex;
    gap: 8px;
  }

  .f-btn {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: #cbd5e1;
    font-size: 0.82rem;
    font-weight: 600;
    padding: 7px 14px;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .f-btn:hover {
    background: rgba(255, 255, 255, 0.15);
    color: #ffffff;
  }

  .f-btn.active {
    background: #00d26a;
    color: #061912;
    border-color: #00d26a;
    font-weight: 800;
  }

  .facility-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 16px;
  }

  .facility-card {
    background: rgba(15, 27, 48, 0.8);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 14px;
    padding: 16px 20px;
    display: flex;
    flex-direction: column;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  }

  .fac-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }

  .fac-type-badge {
    background: rgba(245, 158, 11, 0.15);
    color: #fbbf24;
    border: 1px solid rgba(245, 158, 11, 0.35);
    font-size: 0.68rem;
    font-weight: 800;
    padding: 3px 8px;
    border-radius: 6px;
    letter-spacing: 0.5px;
  }

  .fac-type-badge.hospital {
    background: rgba(0, 94, 184, 0.25);
    color: #60a5fa;
    border-color: rgba(96, 165, 250, 0.45);
  }

  .fac-region {
    font-size: 0.72rem;
    color: #64748b;
  }

  .fac-name {
    font-size: 1rem;
    font-weight: 800;
    margin: 0 0 14px 0;
    color: #ffffff;
    line-height: 1.3;
  }

  .fac-metrics {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    background: rgba(9, 19, 34, 0.8);
    padding: 8px 12px;
    border-radius: 8px;
    margin-bottom: 12px;
  }

  .f-metric {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .m-val {
    font-size: 0.85rem;
    font-weight: 800;
    color: #f8fafc;
  }

  .m-val.highlight {
    color: #00d26a;
  }

  .m-lbl {
    font-size: 0.62rem;
    color: #64748b;
    text-transform: uppercase;
    margin-top: 2px;
  }

  .fac-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 8px;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
  }

  .telemetry-label {
    font-size: 0.72rem;
    font-weight: 700;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .status-indicator {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.72rem;
    color: #94a3b8;
  }

  .status-indicator .dot {
    width: 6px;
    height: 6px;
    background: #00d26a;
    border-radius: 50%;
    box-shadow: 0 0 6px #00d26a;
  }

  @media (max-width: 1024px) {
    .counters-row {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 640px) {
    .counters-row {
      grid-template-columns: 1fr;
    }
  }
</style>
