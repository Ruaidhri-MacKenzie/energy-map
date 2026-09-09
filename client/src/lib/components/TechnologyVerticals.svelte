<script lang="ts">
  import { gbeStore } from '$lib/stores/gbe.svelte';
  import type { GbeVertical } from '$lib/utils/gbeData';

  let activeIndex = $state(0);
  let activeVertical = $derived(gbeStore.verticals[activeIndex] || gbeStore.verticals[0]);
</script>

<div class="verticals-container" class:touch-scale={gbeStore.touchTableMode}>
  <div class="verticals-header">
    <span class="badge">STRATEGIC VERTICALS</span>
    <h2>Great British Energy Strategic Pillars & Technologies</h2>
    <p class="header-sub">
      Targeted public investment in the critical clean technologies and regional supply chains
      required to deliver Clean Power by 2030.
    </p>
  </div>

  <div class="verticals-layout">
    <!-- Vertical Tabs Sidebar -->
    <div class="verticals-nav">
      {#each gbeStore.verticals as vert, idx}
        <button
          class="vert-tab-btn"
          class:active={idx === activeIndex}
          onclick={() => (activeIndex = idx)}
        >
          <div class="btn-icon">
            {#if vert.icon === 'wind'}
              💨
            {:else if vert.icon === 'zap'}
              ⚡
            {:else if vert.icon === 'sun'}
              ☀️
            {:else}
              ⚓
            {/if}
          </div>
          <div class="btn-text-wrap">
            <span class="btn-title">{vert.title}</span>
            <span class="btn-sub">{vert.subtitle}</span>
          </div>
        </button>
      {/each}
    </div>

    <!-- Active Vertical Content Card -->
    {#if activeVertical}
      <div class="vert-content-card">
        <div class="hero-image-wrap">
          <img src={activeVertical.image_url} alt={activeVertical.title} />
          <div class="image-gradient"></div>
          <div class="hero-overlay">
            <h3 class="hero-title">{activeVertical.title}</h3>
            <p class="hero-subtitle">{activeVertical.subtitle}</p>
          </div>
        </div>

        <div class="card-details">
          <div class="summary-section">
            <h4>Strategic Role & GBE Mission</h4>
            <p>{activeVertical.summary}</p>
          </div>

          <div class="tech-stack-section">
            <h4>Key Technology Enablers</h4>
            <div class="tech-tags">
              {#each activeVertical.key_technologies as tech}
                <div class="tech-tag">
                  <span class="check-icon">✓</span>
                  <span>{tech}</span>
                </div>
              {/each}
            </div>
          </div>

          <div class="target-impact-banner">
            <div class="impact-icon">🎯</div>
            <div class="impact-body">
              <span class="impact-label">2030 Target Impact</span>
              <span class="impact-val">{activeVertical.target_impact}</span>
            </div>
          </div>
        </div>
      </div>
    {/if}
  </div>
</div>

<style>
  .verticals-container {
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

  .verticals-header h2 {
    font-size: 1.7rem;
    font-weight: 800;
    margin: 0 0 6px 0;
  }

  .header-sub {
    color: #94a3b8;
    font-size: 0.95rem;
    max-width: 820px;
    margin: 0 0 24px 0;
    line-height: 1.5;
  }

  .verticals-layout {
    display: grid;
    grid-template-columns: 340px 1fr;
    gap: 24px;
    padding-bottom: 40px;
  }

  .verticals-nav {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .vert-tab-btn {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    background: rgba(15, 27, 48, 0.7);
    border: 1px solid rgba(255, 255, 255, 0.08);
    padding: 16px;
    border-radius: 14px;
    cursor: pointer;
    text-align: left;
    transition: all 0.2s ease;
  }

  .touch-scale .vert-tab-btn {
    padding: 18px;
  }

  .vert-tab-btn:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(0, 210, 106, 0.3);
  }

  .vert-tab-btn.active {
    background: rgba(0, 210, 106, 0.15);
    border-color: #00d26a;
    box-shadow: 0 0 16px rgba(0, 210, 106, 0.2);
  }

  .btn-icon {
    font-size: 1.4rem;
    line-height: 1;
    margin-top: 2px;
  }

  .btn-text-wrap {
    display: flex;
    flex-direction: column;
  }

  .btn-title {
    font-size: 0.95rem;
    font-weight: 800;
    color: #ffffff;
    line-height: 1.3;
  }

  .vert-tab-btn.active .btn-title {
    color: #34d399;
  }

  .btn-sub {
    font-size: 0.75rem;
    color: #94a3b8;
    margin-top: 4px;
    line-height: 1.3;
  }

  .vert-content-card {
    background: rgba(15, 27, 48, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 18px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .hero-image-wrap {
    position: relative;
    height: 220px;
  }

  .hero-image-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .image-gradient {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(9, 19, 34, 0.1) 0%, rgba(9, 19, 34, 0.9) 100%);
  }

  .hero-overlay {
    position: absolute;
    bottom: 20px;
    left: 24px;
    right: 24px;
  }

  .hero-title {
    font-size: 1.6rem;
    font-weight: 800;
    margin: 0 0 4px 0;
    color: #ffffff;
  }

  .hero-subtitle {
    font-size: 0.95rem;
    color: #38bdf8;
    margin: 0;
    font-weight: 600;
  }

  .card-details {
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .summary-section h4,
  .tech-stack-section h4 {
    font-size: 0.85rem;
    font-weight: 700;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin: 0 0 8px 0;
  }

  .summary-section p {
    font-size: 0.95rem;
    color: #cbd5e1;
    line-height: 1.6;
    margin: 0;
  }

  .tech-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .tech-tag {
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.12);
    padding: 6px 12px;
    border-radius: 8px;
    font-size: 0.85rem;
    color: #f1f5f9;
  }

  .check-icon {
    color: #00d26a;
    font-weight: 800;
  }

  .target-impact-banner {
    display: flex;
    align-items: center;
    gap: 16px;
    background: linear-gradient(135deg, rgba(0, 210, 106, 0.15) 0%, rgba(2, 132, 199, 0.15) 100%);
    border: 1px solid rgba(0, 210, 106, 0.4);
    padding: 16px 20px;
    border-radius: 12px;
  }

  .impact-icon {
    font-size: 1.8rem;
  }

  .impact-body {
    display: flex;
    flex-direction: column;
  }

  .impact-label {
    font-size: 0.75rem;
    font-weight: 700;
    color: #34d399;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .impact-val {
    font-size: 1.05rem;
    font-weight: 800;
    color: #ffffff;
    margin-top: 2px;
  }

  @media (max-width: 900px) {
    .verticals-layout {
      grid-template-columns: 1fr;
    }
  }
</style>
