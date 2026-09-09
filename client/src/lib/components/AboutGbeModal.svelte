<script lang="ts">
  import { gbeStore } from '$lib/stores/gbe.svelte';
</script>

<div class="about-container" class:touch-scale={gbeStore.touchTableMode}>
  <div class="about-header">
    <span class="badge">HEADQUARTERS & STRATEGIC PLAN</span>
    <h2>Great British Energy - Organisation, Mission & Targets</h2>
    <p class="about-sub">
      A publicly owned clean energy company headquartered in Aberdeen, established to deliver clean
      power by 2030, secure UK energy independence, and create enduring regional prosperity.
    </p>
  </div>

  <div class="about-grid">
    <!-- Mission & Aberdeen HQ Role -->
    <div class="about-card hero-hq">
      <div class="card-tag">GBE HOME</div>
      <h3>Aberdeen: Europe's Clean Energy Transition Capital</h3>
      <p>
        Headquartered in Aberdeen, Great British Energy builds upon more than five decades of
        world-leading offshore and subsea engineering prowess. GBE's presence cements the North East
        of Scotland as the nexus for floating wind innovation, offshore grid development, and
        high-skilled workforce transition.
      </p>
      <div class="hq-points">
        <div class="hq-pt">
          <span class="pt-icon">📍</span>
          <div>
            <strong>National Operational Base</strong>
            <span>Coordinating UK-wide investments and offshore leasing co-ventures.</span>
          </div>
        </div>
        <div class="hq-pt">
          <span class="pt-icon">🎓</span>
          <div>
            <strong>Academic & Digital Collaboration</strong>
            <span
              >Partnering with Robert Gordon University and regional universities on skills, digital
              displays, and energy analytics.</span
            >
          </div>
        </div>
        <div class="hq-pt">
          <span class="pt-icon">⚙️</span>
          <div>
            <strong>Workforce Skills Passports</strong>
            <span
              >Supporting oil & gas professionals transitioning seamlessly into offshore wind and
              hydrogen engineering.</span
            >
          </div>
        </div>
      </div>
    </div>

    <!-- 5-Year Strategic Targets Progress Tracker -->
    <div class="about-card">
      <div class="card-tag">STRATEGIC PLAN</div>
      <h3>5-Year Delivery Targets (2025–2030)</h3>
      <div class="targets-list">
        {#each gbeStore.targets as target}
          <div class="target-item">
            <div class="tgt-head">
              <span class="tgt-pillar">{target.pillar}</span>
              <span class="tgt-val">{target.target_value} {target.unit}</span>
            </div>
            <div class="tgt-title">{target.title}</div>
            <div class="progress-bar-wrap">
              <div class="progress-fill" style="width: {target.progress_percent}%"></div>
            </div>
            <div class="tgt-foot">
              <span>{target.description}</span>
              <span class="pct">{target.progress_percent}% Mobilised</span>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>

  <!-- Strategic Partnerships Section -->
  <div class="partnerships-section">
    <div class="sec-title">Strategic Delivery Partnerships</div>
    <div class="partners-grid">
      {#each gbeStore.partnerships as partner}
        <div class="partner-card">
          <div class="p-type">{partner.type.toUpperCase()} PARTNER</div>
          <h4 class="p-name">{partner.name}</h4>
          <div class="p-role">{partner.role}</div>
          <p class="p-desc">{partner.description}</p>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .about-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #091322;
    color: #ffffff;
    overflow-y: auto;
    padding: 28px 40px;
  }

  .badge {
    background: rgba(0, 210, 106, 0.15);
    border: 1px solid #00d26a;
    color: #34d399;
    font-size: 0.78rem;
    font-weight: 800;
    padding: 4px 12px;
    border-radius: 20px;
    display: inline-block;
    margin-bottom: 8px;
    letter-spacing: 0.5px;
  }

  .about-header h2 {
    font-size: 1.7rem;
    font-weight: 800;
    margin: 0 0 6px 0;
  }

  .about-sub {
    color: #94a3b8;
    font-size: 0.95rem;
    max-width: 820px;
    margin: 0 0 24px 0;
    line-height: 1.5;
  }

  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    margin-bottom: 32px;
  }

  .about-card {
    background: rgba(15, 27, 48, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 18px;
    padding: 24px 28px;
    display: flex;
    flex-direction: column;
  }

  .hero-hq {
    border-color: rgba(0, 210, 106, 0.4);
    background: linear-gradient(180deg, rgba(0, 210, 106, 0.08) 0%, rgba(15, 27, 48, 0.85) 100%);
  }

  .card-tag {
    font-size: 0.72rem;
    font-weight: 800;
    color: #00d26a;
    letter-spacing: 0.5px;
    margin-bottom: 6px;
  }

  .about-card h3 {
    font-size: 1.25rem;
    font-weight: 800;
    margin: 0 0 12px 0;
    color: #ffffff;
  }

  .about-card p {
    font-size: 0.92rem;
    color: #cbd5e1;
    line-height: 1.6;
    margin: 0 0 20px 0;
  }

  .hq-points {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .hq-pt {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    background: rgba(255, 255, 255, 0.03);
    padding: 10px 14px;
    border-radius: 10px;
  }

  .pt-icon {
    font-size: 1.2rem;
  }

  .hq-pt strong {
    display: block;
    font-size: 0.88rem;
    color: #ffffff;
    margin-bottom: 2px;
  }

  .hq-pt span {
    font-size: 0.78rem;
    color: #94a3b8;
    line-height: 1.4;
  }

  .targets-list {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .target-item {
    background: rgba(9, 19, 34, 0.8);
    padding: 12px 14px;
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, 0.06);
  }

  .tgt-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 4px;
  }

  .tgt-pillar {
    font-size: 0.7rem;
    color: #38bdf8;
    font-weight: 700;
    text-transform: uppercase;
  }

  .tgt-val {
    font-size: 0.92rem;
    font-weight: 800;
    color: #00d26a;
  }

  .tgt-title {
    font-size: 0.88rem;
    font-weight: 700;
    color: #f8fafc;
    margin-bottom: 8px;
  }

  .progress-bar-wrap {
    height: 6px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
    overflow: hidden;
    margin-bottom: 6px;
  }

  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #00d26a 0%, #38bdf8 100%);
    border-radius: 3px;
  }

  .tgt-foot {
    display: flex;
    justify-content: space-between;
    font-size: 0.72rem;
    color: #64748b;
  }

  .tgt-foot .pct {
    color: #cbd5e1;
    font-weight: 700;
  }

  .partnerships-section {
    padding-bottom: 40px;
  }

  .sec-title {
    font-size: 1.1rem;
    font-weight: 800;
    color: #ffffff;
    margin-bottom: 16px;
  }

  .partners-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
  }

  .partner-card {
    background: rgba(15, 27, 48, 0.8);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 14px;
    padding: 18px;
    display: flex;
    flex-direction: column;
  }

  .p-type {
    font-size: 0.68rem;
    font-weight: 800;
    color: #38bdf8;
    letter-spacing: 0.5px;
    margin-bottom: 4px;
  }

  .p-name {
    font-size: 1rem;
    font-weight: 800;
    color: #ffffff;
    margin: 0 0 4px 0;
  }

  .p-role {
    font-size: 0.78rem;
    font-weight: 600;
    color: #34d399;
    margin-bottom: 8px;
  }

  .p-desc {
    font-size: 0.8rem;
    color: #94a3b8;
    line-height: 1.4;
    margin: 0;
  }

  @media (max-width: 900px) {
    .about-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
