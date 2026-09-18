<script lang="ts">
  import { gbeStore } from '$lib/stores/gbe.svelte';
  import { getVideoThumbnail } from '$lib/utils/gbeData';

  interface Props {
    feature: GeoJSON.Feature | null;
    onClose: () => void;
  }

  let { feature, onClose }: Props = $props();

  // Format property keys: snake_case -> Title Case
  function formatKey(key: string): string {
    if (key === 'annual_bill_saving_gbp') return 'Annual Bill Savings (Yr 1)';
    if (key === 'total_bill_saving_gbp') return 'Lifetime Bill Savings';
    if (key === 'annual_energy_saving_kwh') return 'Annual Energy Saving';
    if (key === 'total_energy_saving_kwh') return 'Lifetime Energy Saving';
    if (key === 'grant_gbp') return 'Grant Funding';
    if (key === 'capacity_kw') return 'Installed Capacity';
    return key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  }

  // Format property values
  function formatValue(key: string, value: unknown): string {
    if (value === null || value === undefined) return '—';
    if (typeof value === 'number') {
      if (key.includes('gbp') || key.includes('grant') || key.includes('saving')) {
        return `£${Math.round(value).toLocaleString()}`;
      }
      if (key === 'capacity_kw') {
        return `${value.toLocaleString()} kW`;
      }
      if (key.includes('kwh')) {
        return `${Math.round(value).toLocaleString()} kWh`;
      }
      return value.toLocaleString();
    }
    return String(value);
  }

  let isGbeProject = $derived(
    Boolean(feature?.properties?.investment_gbe !== undefined || feature?.properties?.slug)
  );
  let featureProps = $derived<Record<string, any>>(feature?.properties || {});
  let imgFailed = $state(false);
  let imgLoaded = $state(false);

  let currentImgSrc = $derived(
    featureProps.media_url ? getVideoThumbnail(featureProps.media_url) : ''
  );

  let hasMedia = $derived(
    Boolean(currentImgSrc && !imgFailed)
  );

  // Exclude videos from the map popup; only keep official photography if available
  let projectPhotos = $derived(
    featureProps.slug
      ? gbeStore.comms.filter((c) => c.projectSlug === featureProps.slug && c.mediaType === 'image')
      : []
  );

  let kpiCount = $derived(
    (Number(featureProps.investment_gbe) > 0 ? 1 : 0) +
    (Number(featureProps.capital_mobilised) > 0 ? 1 : 0) +
    (Number(featureProps.jobs_created) > 0 ? 1 : 0) +
    (Number(featureProps.capacity_mw) > 0 ? 1 : 0)
  );

  $effect(() => {
    // Reset image loading states immediately whenever the image source changes
    if (currentImgSrc) {
      imgLoaded = false;
      imgFailed = false;
    }
  });

  function formatStatus(status?: string): string {
    if (!status) return 'ACTIVE';
    if (status === 'strategic-hub') return 'NATIONAL HQ';
    if (status === 'in-construction') return 'IN CONSTRUCTION';
    if (status === 'development') return 'IN DEVELOPMENT';
    if (status === 'operational') return 'OPERATIONAL';
    return String(status).replace(/-/g, ' ').toUpperCase();
  }
</script>

{#if feature}
  <div
    class="feature-popup"
    class:gbe-theme={isGbeProject}
    role="dialog"
    aria-label="Feature details"
  >
    <div class="popup-header">
      <div class="header-titles">
        {#if isGbeProject}
          <span class="gbe-badge">GREAT BRITISH ENERGY</span>
        {:else if featureProps.scheme}
          <span class="gbe-badge">{featureProps.scheme.toUpperCase()} • DELIVERED SCHEME</span>
        {/if}
        <h3>{featureProps.name || 'Feature Details'}</h3>
      </div>
      <button class="close-btn" onclick={onClose} aria-label="Close">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>

    {#if isGbeProject}
      <div class="gbe-body">
        {#if hasMedia}
          <div class="media-preview">
            {#if !imgLoaded && !imgFailed}
              <div class="media-skeleton">
                <div class="skeleton-shimmer"></div>
              </div>
            {/if}
            {#key currentImgSrc}
              <img
                src={currentImgSrc}
                alt=""
                class:loaded={imgLoaded}
                onload={() => {
                  imgLoaded = true;
                }}
                onerror={() => {
                  imgFailed = true;
                }}
              />
            {/key}
            <div class="status-overlay" class:hub={featureProps.status === 'strategic-hub'}>
              {formatStatus(featureProps.status)}
            </div>
            {#if featureProps.video_url}
              <button
                class="popup-video-overlay-btn"
                onclick={() => {
                  gbeStore.openMediaModal({
                    mediaUrl: featureProps.video_url,
                    mediaType: 'video',
                    title: featureProps.name,
                    location: featureProps.location_name,
                    category: featureProps.category,
                    description: featureProps.summary,
                  });
                }}
              >
                <span>▶ Watch Video</span>
              </button>
            {/if}
          </div>
        {/if}

        <div class="gbe-content">
          <div class="meta-tags-row">
            {#if featureProps.status && !hasMedia}
              <span class="status-pill" class:hub={featureProps.status === 'strategic-hub'}>
                {formatStatus(featureProps.status)}
              </span>
            {/if}
            {#if featureProps.technology}
              <span class="tech-label">{featureProps.technology}</span>
            {/if}
          </div>
          <p class="summary-p">{featureProps.summary || featureProps.details || ''}</p>

          <!-- KPI Metric Pill Box -->
          <div class="gbe-kpi-grid count-{kpiCount}">
            {#if Number(featureProps.investment_gbe) > 0}
              <div class="kpi-item">
                <span class="v">£{featureProps.investment_gbe}M</span>
                <span class="l">GBE Direct</span>
              </div>
            {/if}
            {#if Number(featureProps.capital_mobilised) > 0}
              <div class="kpi-item">
                <span class="v">£{featureProps.capital_mobilised}M</span>
                <span class="l">Mobilised</span>
              </div>
            {/if}
            {#if Number(featureProps.jobs_created) > 0}
              <div class="kpi-item highlight">
                <span class="v">{Number(featureProps.jobs_created).toLocaleString()}</span>
                <span class="l">Jobs</span>
              </div>
            {/if}
            {#if Number(featureProps.capacity_mw) > 0}
              <div class="kpi-item">
                <span class="v">{featureProps.capacity_mw} MW</span>
                <span class="l">Capacity</span>
              </div>
            {/if}
          </div>

          {#if featureProps.slug !== 'gbe-hq-aberdeen' && featureProps.partner_orgs && Array.isArray(featureProps.partner_orgs) && featureProps.partner_orgs.length > 0}
            <div class="partners-row">
              <span class="part-title">Partners:</span>
              <div class="part-tags">
                {#each featureProps.partner_orgs as org}
                  <span class="p-tag">{org}</span>
                {/each}
              </div>
            </div>
          {/if}

          {#if projectPhotos.length > 0}
            <div class="comms-section">
              <span class="comms-header">Official Photography:</span>
              <div class="comms-list">
                {#each projectPhotos as photo}
                  <button class="comm-btn" onclick={() => gbeStore.openMediaModal(photo)}>
                    <span class="comm-badge">📷</span>
                    <span class="comm-text">{photo.title}</span>
                  </button>
                {/each}
              </div>
            </div>
          {/if}
        </div>
      </div>
    {:else if featureProps.scheme}
      <!-- Delivered Public Scheme Details -->
      <div class="popup-body delivered-body">
        <div class="scheme-banner">
          <span class="scheme-tag">
            {#if featureProps.scheme === 'Solar on schools'}
              🏫 SCHOOLS SOLAR
            {:else if featureProps.scheme === 'Solar on hospitals'}
              🏥 NHS HOSPITALS SOLAR
            {:else if featureProps.scheme === 'GBE CF'}
              👥 GBE COMMUNITY FUND
            {:else}
              🏛️ PUBLIC FACILITY RETROFIT
            {/if}
          </span>
          {#if featureProps.region}
            <span class="scheme-loc">{featureProps.region}</span>
          {/if}
        </div>

        <div class="delivered-kpis">
          {#if featureProps.capacity_kw && featureProps.capacity_kw > 0}
            <div class="d-kpi">
              <span class="v">{featureProps.capacity_kw.toLocaleString()} kWp</span>
              <span class="l">Capacity</span>
            </div>
          {/if}
          {#if featureProps.annual_bill_saving_gbp && featureProps.annual_bill_saving_gbp > 0}
            <div class="d-kpi highlight">
              <span class="v">£{Math.round(featureProps.annual_bill_saving_gbp).toLocaleString()}</span>
              <span class="l">Annual Saving</span>
            </div>
          {/if}
          {#if featureProps.total_bill_saving_gbp && featureProps.total_bill_saving_gbp > 0}
            <div class="d-kpi">
              <span class="v">£{Math.round(featureProps.total_bill_saving_gbp).toLocaleString()}</span>
              <span class="l">Lifetime Saving</span>
            </div>
          {/if}
          {#if featureProps.grant_gbp && featureProps.grant_gbp > 0}
            <div class="d-kpi">
              <span class="v">£{Math.round(featureProps.grant_gbp).toLocaleString()}</span>
              <span class="l">Funding / Capex</span>
            </div>
          {/if}
          {#if featureProps.annual_co2_saving_tonnes && featureProps.annual_co2_saving_tonnes > 0}
            <div class="d-kpi">
              <span class="v">{featureProps.annual_co2_saving_tonnes.toFixed(1)} t</span>
              <span class="l">CO₂ Saved / Yr</span>
            </div>
          {/if}
        </div>

        <div class="scheme-meta-list">
          {#if featureProps.organization}
            <div class="s-row">
              <span class="s-k">Organisation:</span>
              <span class="s-v">{featureProps.organization}</span>
            </div>
          {/if}
          {#if featureProps.technology}
            <div class="s-row">
              <span class="s-k">Technology:</span>
              <span class="s-v">{featureProps.technology}</span>
            </div>
          {/if}
          {#if featureProps.partner}
            <div class="s-row">
              <span class="s-k">Delivery Partner:</span>
              <span class="s-v">{featureProps.partner}</span>
            </div>
          {/if}
          {#if featureProps.postcode}
            <div class="s-row">
              <span class="s-k">Postcode:</span>
              <span class="s-v mono">{featureProps.postcode}</span>
            </div>
          {/if}
        </div>
      </div>
    {:else}
      <div class="popup-body">
        <table class="properties-table">
          <tbody>
            {#each Object.entries(featureProps) as [key, value] (key)}
              {#if key !== 'name' && key !== 'media_url'}
                <tr>
                  <td class="prop-key">{formatKey(key)}</td>
                  <td class="prop-value">{formatValue(key, value)}</td>
                </tr>
              {/if}
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </div>
{/if}

<style>
  .feature-popup {
    background-color: #081d3d;
    color: #ffffff;
    border-radius: 16px;
    border: 1px solid rgba(80, 176, 191, 0.3);
    display: flex;
    flex-direction: column;
    max-width: 390px;
    max-height: min(720px, calc(100vh - 120px));
    width: 100%;
    overflow: hidden;
    box-shadow: 0 20px 48px rgba(0, 0, 0, 0.7);
  }

  .feature-popup.gbe-theme {
    border-color: rgba(76, 164, 93, 0.5);
    box-shadow:
      0 20px 48px rgba(0, 0, 0, 0.7),
      0 0 28px rgba(76, 164, 93, 0.2);
  }

  .popup-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 14px 16px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    background-color: #001f4d;
  }

  .header-titles {
    display: flex;
    flex-direction: column;
  }

  .gbe-badge {
    font-size: 0.68rem;
    font-weight: 800;
    color: #4ca45d;
    letter-spacing: 0.5px;
    margin-bottom: 4px;
  }

  .status-pill {
    background: rgba(80, 176, 191, 0.15);
    color: #50b0bf;
    border: 1px solid rgba(80, 176, 191, 0.4);
    font-size: 0.62rem;
    font-weight: 800;
    padding: 1px 6px;
    border-radius: 4px;
    letter-spacing: 0.5px;
  }

  .status-pill.hub,
  .status-overlay.hub {
    background: #4ca45d;
    color: #ffffff;
    font-weight: 800;
    border: none;
  }

  .popup-header h3 {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 800;
    color: #ffffff;
    line-height: 1.3;
  }

  .close-btn {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
    cursor: pointer;
    color: #94a3b8;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 6px;
    transition: all 0.2s ease;
  }

  .close-btn:hover {
    background-color: rgba(255, 255, 255, 0.2);
    color: #ffffff;
  }

  .media-preview {
    position: relative;
    width: 100%;
    height: 160px;
    background: #041026;
    overflow: hidden;
    flex-shrink: 0;
  }

  .media-preview img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 0.2s ease-in;
  }

  .media-preview img.loaded {
    opacity: 1;
  }

  .media-skeleton {
    position: absolute;
    inset: 0;
    background: #081d3d;
    overflow: hidden;
    z-index: 1;
  }

  .skeleton-shimmer {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(80, 176, 191, 0.12) 50%,
      transparent 100%
    );
    animation: shimmer 1.5s infinite;
  }

  @keyframes shimmer {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(100%);
    }
  }

  .popup-video-overlay-btn {
    position: absolute;
    bottom: 8px;
    right: 8px;
    background: rgba(0, 31, 77, 0.85);
    border: 1px solid rgba(76, 164, 93, 0.5);
    color: #ffffff;
    font-size: 0.72rem;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 999px;
    display: flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
    backdrop-filter: blur(4px);
    transition: all 0.2s ease;
  }

  .popup-video-overlay-btn:hover {
    background: #4ca45d;
    color: #ffffff;
    transform: scale(1.04);
  }

  .status-overlay {
    position: absolute;
    top: 8px;
    left: 8px;
    background: rgba(4, 16, 38, 0.85);
    color: #50b0bf;
    font-size: 0.65rem;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 4px;
    border: 1px solid rgba(80, 176, 191, 0.4);
  }

  .gbe-body {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
    scrollbar-color: rgba(80, 176, 191, 0.35) transparent;
  }

  .gbe-body::-webkit-scrollbar {
    width: 5px;
  }

  .gbe-body::-webkit-scrollbar-track {
    background: transparent;
  }

  .gbe-body::-webkit-scrollbar-thumb {
    background: rgba(80, 176, 191, 0.35);
    border-radius: 3px;
  }

  .gbe-body::-webkit-scrollbar-thumb:hover {
    background: rgba(80, 176, 191, 0.6);
  }

  .gbe-content {
    padding: 16px 18px 20px 18px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .meta-tags-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .tech-label {
    display: inline-flex;
    align-items: center;
    font-size: 0.68rem;
    font-weight: 700;
    color: #4ca45d;
    background: rgba(76, 164, 93, 0.12);
    border: 1px solid rgba(76, 164, 93, 0.35);
    padding: 3px 8px;
    border-radius: 6px;
    letter-spacing: 0.4px;
    line-height: 1.2;
  }

  .summary-p {
    font-size: 0.84rem;
    color: #cbd5e1;
    line-height: 1.55;
    margin: 0;
  }

  .gbe-kpi-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(88px, 1fr));
    gap: 8px;
    background: rgba(4, 16, 38, 0.7);
    border: 1px solid rgba(80, 176, 191, 0.2);
    padding: 10px 8px;
    border-radius: 10px;
  }

  .gbe-kpi-grid.count-1 {
    grid-template-columns: 1fr;
  }

  .gbe-kpi-grid.count-2,
  .gbe-kpi-grid.count-4 {
    grid-template-columns: repeat(2, 1fr);
  }

  .gbe-kpi-grid.count-3 {
    grid-template-columns: repeat(3, 1fr);
  }

  .kpi-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 6px 4px;
    background: rgba(255, 255, 255, 0.02);
    border-radius: 6px;
    min-width: 0;
  }

  .kpi-item .v {
    font-size: 1.05rem;
    font-weight: 800;
    color: #ffffff;
    line-height: 1.2;
    white-space: nowrap;
  }

  .kpi-item.highlight .v {
    color: #4ca45d;
  }

  .kpi-item .l {
    font-size: 0.62rem;
    color: #8fa4bc;
    text-transform: uppercase;
    font-weight: 700;
    letter-spacing: 0.4px;
    margin-top: 3px;
    white-space: nowrap;
  }

  .partners-row {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-top: 8px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }

  .part-title {
    font-size: 0.68rem;
    color: #8fa4bc;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .part-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .p-tag {
    background: rgba(80, 176, 191, 0.08);
    border: 1px solid rgba(80, 176, 191, 0.2);
    color: #cbd5e1;
    font-size: 0.72rem;
    font-weight: 500;
    padding: 3px 8px;
    border-radius: 6px;
    line-height: 1.3;
  }

  .popup-body {
    padding: 0;
    overflow-y: auto;
  }

  .properties-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.85rem;
  }

  .properties-table tr:nth-child(even) {
    background-color: rgba(255, 255, 255, 0.03);
  }

  .properties-table td {
    padding: 8px 14px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }

  .prop-key {
    font-weight: 600;
    color: #94a3b8;
    width: 40%;
    vertical-align: top;
  }

  .prop-value {
    color: #f1f5f9;
    word-break: break-word;
  }

  .media-preview {
    position: relative;
    width: 100%;
    height: 140px;
    background: #000;
    overflow: hidden;
  }


  .comms-section {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 4px;
    padding-top: 8px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }

  .comms-header {
    font-size: 0.68rem;
    font-weight: 700;
    color: #4ca45d;
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  .comms-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 120px;
    overflow-y: auto;
  }

  .comm-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 6px;
    color: #f1f5f9;
    font-size: 0.76rem;
    text-align: left;
    cursor: pointer;
    transition:
      background 0.15s ease,
      border-color 0.15s ease;
  }

  .comm-btn:hover {
    background: rgba(76, 164, 93, 0.15);
    border-color: rgba(76, 164, 93, 0.35);
  }

  .comm-badge {
    color: #4ca45d;
    font-size: 0.75rem;
  }

  .comm-text {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Delivered Scheme Styles */
  .delivered-body {
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    overflow-y: auto;
  }

  .scheme-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .scheme-tag {
    font-size: 0.7rem;
    font-weight: 800;
    color: #4ca45d;
    background: rgba(76, 164, 93, 0.12);
    border: 1px solid rgba(76, 164, 93, 0.35);
    padding: 2px 7px;
    border-radius: 4px;
    letter-spacing: 0.3px;
  }

  .scheme-loc {
    font-size: 0.72rem;
    color: #94a3b8;
    font-weight: 600;
  }

  .delivered-kpis {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    background: rgba(4, 16, 38, 0.85);
    border: 1px solid rgba(80, 176, 191, 0.15);
    padding: 10px;
    border-radius: 8px;
  }

  .d-kpi {
    display: flex;
    flex-direction: column;
  }

  .d-kpi .v {
    font-size: 0.95rem;
    font-weight: 800;
    color: #ffffff;
  }

  .d-kpi.highlight .v {
    color: #4ca45d;
  }

  .d-kpi .l {
    font-size: 0.65rem;
    color: #94a3b8;
    text-transform: uppercase;
    font-weight: 600;
    letter-spacing: 0.03em;
  }

  .scheme-meta-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-top: 6px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }

  .s-row {
    display: flex;
    justify-content: space-between;
    font-size: 0.78rem;
    gap: 8px;
  }

  .s-k {
    color: #94a3b8;
    font-weight: 600;
    flex-shrink: 0;
  }

  .s-v {
    color: #e2e8f0;
    text-align: right;
    word-break: break-word;
  }

  .s-v.mono {
    font-family: monospace;
    color: #50b0bf;
    font-weight: 700;
  }
</style>
