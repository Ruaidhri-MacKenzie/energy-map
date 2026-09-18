<script lang="ts">
  import { gbeStore } from '$lib/stores/gbe.svelte';

  let publicBudget = $state(8.3); // £B
  let leverageRatio = $state(3.2); // x
  let cleanPowerPct = $state(95); // %

  let totalCapital = $derived(+(publicBudget + publicBudget * leverageRatio).toFixed(1));
  let directJobs = $derived(Math.round(publicBudget * 6800 + leverageRatio * 12500));
  let indirectJobs = $derived(Math.round(directJobs * 1.65));
  let totalJobs = $derived(directJobs + indirectJobs);
  let cleanGwAdded = $derived(+(totalCapital * 0.42 * (cleanPowerPct / 100)).toFixed(1));
  let co2AvoidedMt = $derived(+(cleanGwAdded * 1.85).toFixed(1));
  let annualBillSavingsM = $derived(Math.round(totalCapital * 14.5));

  const regions = [
    {
      name: 'Aberdeen & North East Scotland',
      share: '24%',
      focus: 'Offshore Subsea Engineering, Floating Wind Ports, GBE HQ R&D',
    },
    {
      name: 'Highlands & Islands & Moray',
      share: '18%',
      focus: 'Pentland FLOW, ScotWind Hubs, Pumped Hydro Storage',
    },
    {
      name: 'Yorkshire, Humber & Teesside',
      share: '22%',
      focus: 'Green Hydrogen Gigafactories, CCUS Clusters, Electrolyser Fleet',
    },
    {
      name: 'Wales & Celtic Sea',
      share: '16%',
      focus: 'Port Talbot Deepwater FLOW, Tidal Stream Demonstrators',
    },
    {
      name: 'Midlands, North West & South',
      share: '20%',
      focus: 'Schools & Hospitals Solar Rollout, Smart Grid, Virtu PVT',
    },
  ];
</script>

<div class="impact-container" class:touch-scale={gbeStore.touchTableMode}>
  <div class="impact-header">
    <div class="title-block">
      <span class="badge">MACROECONOMIC FORECASTER</span>
      <h2>National Economic Impact & Growth Forecaster</h2>
      <p class="desc">
        Explore how public equity co-investment mobilises institutional capital, accelerates Clean
        Power 2030, and creates high-skilled jobs across UK industrial heartlands.
      </p>
    </div>
  </div>

  <div class="impact-grid">
    <!-- Interactive Sliders / Inputs -->
    <div class="controls-card">
      <h3 class="card-heading">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#4ca45d"
          stroke-width="2"
        >
          <circle cx="12" cy="12" r="3" />
          <path
            d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
          />
        </svg>
        <span>Policy & Investment Levers</span>
      </h3>

      <div class="slider-group">
        <div class="slider-header">
          <span class="sl-title">GBE Statutory Public Budget</span>
          <span class="sl-val">£{publicBudget.toFixed(1)} Billion</span>
        </div>
        <input
          type="range"
          min="4.0"
          max="15.0"
          step="0.1"
          bind:value={publicBudget}
          class="range-slider"
        />
        <div class="range-labels">
          <span>£4.0B</span>
          <span>£8.3B (Baseline)</span>
          <span>£15.0B</span>
        </div>
      </div>

      <div class="slider-group">
        <div class="slider-header">
          <span class="sl-title">Private Co-Investment Multiplier</span>
          <span class="sl-val">{leverageRatio.toFixed(1)} : 1</span>
        </div>
        <input
          type="range"
          min="1.5"
          max="5.0"
          step="0.1"
          bind:value={leverageRatio}
          class="range-slider"
        />
        <div class="range-labels">
          <span>1.5x</span>
          <span>3.0x (Target)</span>
          <span>5.0x</span>
        </div>
      </div>

      <div class="slider-group">
        <div class="slider-header">
          <span class="sl-title">2030 Clean Electricity Target Mix</span>
          <span class="sl-val">{cleanPowerPct}% Clean Power</span>
        </div>
        <input
          type="range"
          min="70"
          max="100"
          step="1"
          bind:value={cleanPowerPct}
          class="range-slider"
        />
        <div class="range-labels">
          <span>70%</span>
          <span>95% (Net Zero Grid)</span>
          <span>100%</span>
        </div>
      </div>

      <div class="reset-wrap">
        <button
          class="reset-btn"
          onclick={() => {
            publicBudget = 8.3;
            leverageRatio = 3.2;
            cleanPowerPct = 95;
          }}
        >
          Reset to Strategic Plan Baseline
        </button>
      </div>
    </div>

    <!-- Projected Impact Results -->
    <div class="results-card">
      <h3 class="card-heading">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#50b0bf"
          stroke-width="2"
        >
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
        <span>Forecasted National Outcomes</span>
      </h3>

      <div class="kpi-quad">
        <div class="kpi-box green">
          <div class="kpi-num">£{totalCapital}B</div>
          <div class="kpi-title">Total Capital Mobilised</div>
          <div class="kpi-sub">Public & Private Combined</div>
        </div>

        <div class="kpi-box blue">
          <div class="kpi-num">{totalJobs.toLocaleString()}</div>
          <div class="kpi-title">Clean Energy Jobs</div>
          <div class="kpi-sub">
            {directJobs.toLocaleString()} direct, {indirectJobs.toLocaleString()} supply chain
          </div>
        </div>

        <div class="kpi-box gold">
          <div class="kpi-num">{cleanGwAdded} GW</div>
          <div class="kpi-title">Clean Capacity Unlocked</div>
          <div class="kpi-sub">Offshore FLOW, Solar & H₂</div>
        </div>

        <div class="kpi-box purple">
          <div class="kpi-num">£{annualBillSavingsM}M</div>
          <div class="kpi-title">Annual Public Bill Savings</div>
          <div class="kpi-sub">Across NHS & Public Services</div>
        </div>
      </div>

      <!-- Regional Distribution Table -->
      <div class="regional-section">
        <div class="sec-title">Regional Growth Distribution</div>
        <div class="region-list">
          {#each regions as reg}
            <div class="reg-row">
              <div class="reg-info">
                <span class="reg-name">{reg.name}</span>
                <span class="reg-focus">{reg.focus}</span>
              </div>
              <div class="reg-badge">{reg.share}</div>
            </div>
          {/each}
        </div>
      </div>
    </div>

    <!-- Verified Delivered Schemes Impact Card -->
    <div class="delivered-schemes-card">
      <div class="delivered-head">
        <span class="delivered-badge">OFFICIAL DELIVERED SCHEMES DATA</span>
        <h3>507 Delivered Installations Saving £135.6M in Lifetime Energy Bills</h3>
        <p class="delivered-desc">
          Verified delivery across Great Britain funded through Great British Energy & DESNZ
          partnerships, directly protecting frontline public services and community initiatives.
        </p>
      </div>

      <div class="delivered-stats-grid">
        <div class="d-stat">
          <div class="d-val">245</div>
          <div class="d-lbl">Schools with Solar</div>
          <div class="d-sub">Clean power on school roofs</div>
        </div>
        <div class="d-stat">
          <div class="d-val">78</div>
          <div class="d-lbl">NHS Hospital Trusts</div>
          <div class="d-sub">Saving vital healthcare budgets</div>
        </div>
        <div class="d-stat">
          <div class="d-val">53</div>
          <div class="d-lbl">GBE Community Fund</div>
          <div class="d-sub">Local ownership & renewables</div>
        </div>
        <div class="d-stat">
          <div class="d-val">131</div>
          <div class="d-lbl">MRF Public Facilities</div>
          <div class="d-sub">Council & public retrofit</div>
        </div>
        <div class="d-stat highlight">
          <div class="d-val">£135.7M</div>
          <div class="d-lbl">Total Lifetime Savings</div>
          <div class="d-sub">Direct reduction in public bills</div>
        </div>
        <div class="d-stat highlight">
          <div class="d-val">29.1 MW</div>
          <div class="d-lbl">Delivered Capacity</div>
          <div class="d-sub">Rooftop & community generation</div>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .impact-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #041026;
    color: #ffffff;
    overflow-y: auto;
    padding: 28px 40px;
  }

  .badge {
    background: rgba(76, 164, 93, 0.15);
    border: 1px solid #4ca45d;
    color: #4ca45d;
    font-size: 0.78rem;
    font-weight: 800;
    padding: 4px 12px;
    border-radius: 20px;
    display: inline-block;
    margin-bottom: 8px;
    letter-spacing: 0.5px;
  }

  .title-block h2 {
    font-size: 1.7rem;
    font-weight: 800;
    margin: 0 0 6px 0;
  }

  .desc {
    color: #94a3b8;
    font-size: 0.95rem;
    max-width: 800px;
    margin: 0 0 24px 0;
    line-height: 1.5;
  }

  .impact-grid {
    display: grid;
    grid-template-columns: 1fr 1.3fr;
    gap: 28px;
    padding-bottom: 40px;
  }

  .controls-card,
  .results-card {
    background: #081d3d;
    border: 1px solid rgba(80, 176, 191, 0.2);
    border-radius: 18px;
    padding: 24px 28px;
  }

  .card-heading {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 1.15rem;
    font-weight: 800;
    margin: 0 0 24px 0;
    color: #ffffff;
  }

  .slider-group {
    margin-bottom: 24px;
  }

  .slider-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
  }

  .sl-title {
    font-size: 0.9rem;
    font-weight: 600;
    color: #cbd5e1;
  }

  .sl-val {
    font-size: 1.05rem;
    font-weight: 800;
    color: #4ca45d;
  }

  .range-slider {
    width: 100%;
    height: 8px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.15);
    outline: none;
    cursor: pointer;
    accent-color: #4ca45d;
  }

  .range-labels {
    display: flex;
    justify-content: space-between;
    font-size: 0.75rem;
    color: #64748b;
    margin-top: 6px;
  }

  .reset-wrap {
    margin-top: 24px;
    text-align: center;
  }

  .reset-btn {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: #cbd5e1;
    font-size: 0.82rem;
    font-weight: 600;
    padding: 8px 16px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .reset-btn:hover {
    background: rgba(255, 255, 255, 0.15);
    color: #ffffff;
  }

  .kpi-quad {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 24px;
  }

  .kpi-box {
    padding: 16px 20px;
    border-radius: 14px;
    background: rgba(4, 16, 38, 0.8);
    border: 1px solid rgba(80, 176, 191, 0.2);
  }

  .kpi-box.green {
    border-color: rgba(76, 164, 93, 0.45);
  }
  .kpi-box.blue {
    border-color: rgba(80, 176, 191, 0.4);
  }
  .kpi-box.gold {
    border-color: rgba(249, 198, 67, 0.4);
  }
  .kpi-box.purple {
    border-color: rgba(51, 221, 236, 0.4);
  }

  .kpi-num {
    font-size: 1.7rem;
    font-weight: 900;
    line-height: 1.1;
    margin-bottom: 4px;
  }

  .green .kpi-num {
    color: #4ca45d;
  }
  .blue .kpi-num {
    color: #50b0bf;
  }
  .gold .kpi-num {
    color: #f9c643;
  }
  .purple .kpi-num {
    color: #33ddec;
  }

  .kpi-title {
    font-size: 0.82rem;
    font-weight: 700;
    color: #f1f5f9;
  }

  .kpi-sub {
    font-size: 0.72rem;
    color: #64748b;
    margin-top: 2px;
  }

  .regional-section {
    background: rgba(4, 16, 38, 0.6);
    border: 1px solid rgba(80, 176, 191, 0.15);
    border-radius: 14px;
    padding: 16px 20px;
  }

  .sec-title {
    font-size: 0.85rem;
    font-weight: 700;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 12px;
  }

  .region-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .reg-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 12px;
    background: rgba(255, 255, 255, 0.03);
    border-radius: 8px;
  }

  .reg-info {
    display: flex;
    flex-direction: column;
  }

  .reg-name {
    font-size: 0.88rem;
    font-weight: 700;
    color: #f8fafc;
  }

  .reg-focus {
    font-size: 0.75rem;
    color: #64748b;
  }

  .reg-badge {
    background: rgba(76, 164, 93, 0.15);
    color: #4ca45d;
    font-weight: 800;
    font-size: 0.85rem;
    padding: 4px 10px;
    border-radius: 6px;
  }

  .delivered-schemes-card {
    grid-column: 1 / -1;
    background: linear-gradient(135deg, rgba(0, 52, 121, 0.4) 0%, rgba(4, 16, 38, 0.85) 100%);
    border: 1px solid rgba(80, 176, 191, 0.35);
    border-radius: 18px;
    padding: 26px 30px;
    margin-top: 10px;
  }

  .delivered-badge {
    background: rgba(80, 176, 191, 0.15);
    border: 1px solid #50b0bf;
    color: #50b0bf;
    font-size: 0.72rem;
    font-weight: 800;
    padding: 3px 10px;
    border-radius: 20px;
    letter-spacing: 0.5px;
    display: inline-block;
    margin-bottom: 8px;
  }

  .delivered-head h3 {
    font-size: 1.35rem;
    font-weight: 800;
    margin: 0 0 6px 0;
    color: #ffffff;
  }

  .delivered-desc {
    font-size: 0.88rem;
    color: #94a3b8;
    margin-bottom: 20px;
    max-width: 820px;
    line-height: 1.5;
  }

  .delivered-stats-grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 14px;
  }

  .d-stat {
    background: rgba(4, 16, 38, 0.8);
    border: 1px solid rgba(80, 176, 191, 0.2);
    padding: 16px 12px;
    border-radius: 12px;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .d-stat.highlight {
    border-color: rgba(76, 164, 93, 0.45);
    background: rgba(76, 164, 93, 0.1);
  }

  .d-val {
    font-size: 1.45rem;
    font-weight: 800;
    color: #ffffff;
    margin-bottom: 4px;
  }

  .d-stat.highlight .d-val {
    color: #4ca45d;
  }

  .d-lbl {
    font-size: 0.74rem;
    font-weight: 700;
    color: #e2e8f0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 4px;
  }

  .d-sub {
    font-size: 0.68rem;
    color: #94a3b8;
    line-height: 1.3;
  }

  @media (max-width: 1100px) {
    .delivered-stats-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  @media (max-width: 900px) {
    .impact-grid {
      grid-template-columns: 1fr;
    }
    .delivered-stats-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
</style>
