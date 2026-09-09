<script lang="ts">
  interface Props {
    feature: GeoJSON.Feature | null;
    onClose: () => void;
  }

  let { feature, onClose }: Props = $props();

  // Format property keys: snake_case -> Title Case
  function formatKey(key: string): string {
    return key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  }

  // Format property values
  function formatValue(value: unknown): string {
    if (value === null || value === undefined) return '—';
    if (typeof value === 'number') return value.toLocaleString();
    return String(value);
  }

  let isGbeProject = $derived(
    Boolean(feature?.properties?.investment_gbe !== undefined || feature?.properties?.slug)
  );
  let featureProps = $derived<Record<string, any>>(feature?.properties || {});
  let imgFailed = $state(false);

  $effect(() => {
    // Reset imgFailed when feature changes
    if (feature) {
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
        {#if featureProps.media_url && !imgFailed}
          <div class="media-preview">
            <img
              src={featureProps.media_url}
              alt=""
              onerror={() => {
                imgFailed = true;
              }}
            />
            <div class="status-overlay" class:hub={featureProps.status === 'strategic-hub'}>
              {formatStatus(featureProps.status)}
            </div>
          </div>
        {/if}

        <div class="gbe-content">
          <div class="meta-tags-row">
            {#if featureProps.status && (!featureProps.media_url || imgFailed)}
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
          <div class="gbe-kpi-grid">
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

          {#if featureProps.partner_orgs && Array.isArray(featureProps.partner_orgs)}
            <div class="partners-row">
              <span class="part-title">Partners:</span>
              <div class="part-tags">
                {#each featureProps.partner_orgs as org}
                  <span class="p-tag">{org}</span>
                {/each}
              </div>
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
                  <td class="prop-value">{formatValue(value)}</td>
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
    background-color: #0f1b30;
    color: #ffffff;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    display: flex;
    flex-direction: column;
    max-width: 360px;
    max-height: 480px;
    width: 100%;
    overflow: hidden;
    box-shadow: 0 16px 36px rgba(0, 0, 0, 0.6);
  }

  .feature-popup.gbe-theme {
    border-color: rgba(0, 210, 106, 0.5);
    box-shadow:
      0 16px 40px rgba(0, 0, 0, 0.7),
      0 0 24px rgba(0, 210, 106, 0.2);
  }

  .popup-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 14px 16px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    background-color: #091322;
  }

  .header-titles {
    display: flex;
    flex-direction: column;
  }

  .gbe-badge {
    font-size: 0.68rem;
    font-weight: 800;
    color: #00d26a;
    letter-spacing: 0.5px;
    margin-bottom: 4px;
  }

  .status-pill {
    background: rgba(56, 189, 248, 0.15);
    color: #38bdf8;
    border: 1px solid rgba(56, 189, 248, 0.4);
    font-size: 0.62rem;
    font-weight: 800;
    padding: 1px 6px;
    border-radius: 4px;
    letter-spacing: 0.5px;
  }

  .status-pill.hub,
  .status-overlay.hub {
    background: linear-gradient(135deg, #00d26a 0%, #059669 100%);
    color: #061912;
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
    height: 140px;
    overflow: hidden;
  }

  .media-preview img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .status-overlay {
    position: absolute;
    top: 8px;
    left: 8px;
    background: rgba(9, 19, 34, 0.85);
    color: #38bdf8;
    font-size: 0.65rem;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 4px;
    border: 1px solid rgba(56, 189, 248, 0.4);
  }

  .gbe-body {
    overflow-y: auto;
  }

  .gbe-content {
    padding: 16px;
  }

  .meta-tags-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    flex-wrap: wrap;
  }

  .tech-label {
    font-size: 0.72rem;
    font-weight: 700;
    color: #34d399;
    text-transform: uppercase;
  }

  .summary-p {
    font-size: 0.85rem;
    color: #cbd5e1;
    line-height: 1.5;
    margin: 0 0 14px 0;
  }

  .gbe-kpi-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    background: rgba(9, 19, 34, 0.8);
    border: 1px solid rgba(255, 255, 255, 0.08);
    padding: 10px;
    border-radius: 8px;
    margin-bottom: 14px;
  }

  .kpi-item {
    display: flex;
    flex-direction: column;
  }

  .kpi-item .v {
    font-size: 1rem;
    font-weight: 800;
    color: #ffffff;
  }

  .kpi-item.highlight .v {
    color: #00d26a;
  }

  .kpi-item .l {
    font-size: 0.65rem;
    color: #64748b;
    text-transform: uppercase;
  }

  .partners-row {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .part-title {
    font-size: 0.7rem;
    color: #64748b;
    font-weight: 700;
    text-transform: uppercase;
  }

  .part-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }

  .p-tag {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #94a3b8;
    font-size: 0.72rem;
    padding: 2px 6px;
    border-radius: 4px;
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
</style>
