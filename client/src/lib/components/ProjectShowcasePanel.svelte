<script lang="ts">
  import { gbeStore } from '$lib/stores/gbe.svelte';
  import type { GbeProject } from '$lib/utils/gbeData';

  interface Props {
    onFlyToProject?: (project: GbeProject) => void;
  }

  let { onFlyToProject }: Props = $props();

  let selectedCategory = $state<string>('all');
  let searchQuery = $state<string>('');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'FLOW', label: 'Floating Wind (FLOW)' },
    { id: 'Hydrogen', label: 'Green Hydrogen' },
    { id: 'Solar', label: 'Solar & Public Heat' },
    { id: 'Strategic', label: 'Aberdeen HQ & Grid' }
  ];

  let filteredProjects = $derived(
    gbeStore.projects.filter(p => {
      const matchCat =
        selectedCategory === 'all' ||
        (selectedCategory === 'FLOW' && p.category.includes('Floating')) ||
        (selectedCategory === 'Hydrogen' && p.category.includes('Hydrogen')) ||
        (selectedCategory === 'Solar' && (p.category.includes('Solar') || p.category.includes('Heat'))) ||
        (selectedCategory === 'Strategic' && (p.category.includes('Strategic') || p.category.includes('Grid')));

      const matchSearch =
        searchQuery.trim() === '' ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.technology.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCat && matchSearch;
    })
  );

  function handleSelect(p: GbeProject) {
    gbeStore.selectProject(p);
  }

  function handleFlyTo(p: GbeProject, e: MouseEvent) {
    e.stopPropagation();
    gbeStore.selectProject(p);
    gbeStore.setTab('map');
    if (onFlyToProject) {
      onFlyToProject(p);
    }
  }
  let failedImages = $state(new Set<number>());

  function handleImageError(id: number) {
    failedImages.add(id);
    failedImages = new Set(failedImages);
  }

  function formatStatus(status: string): string {
    if (status === 'strategic-hub') return 'NATIONAL HQ';
    if (status === 'in-construction') return 'IN CONSTRUCTION';
    if (status === 'development') return 'IN DEVELOPMENT';
    if (status === 'operational') return 'OPERATIONAL';
    return status.replace(/-/g, ' ').toUpperCase();
  }
</script>

<div class="projects-panel" class:touch-scale={gbeStore.touchTableMode}>
  <div class="panel-top">
    <div class="top-row">
      <div class="title-wrap">
        <h2>GBE Project & Investment Portfolio</h2>
        <p class="subtitle">Confirmed capital commitments, pioneer demonstrators, and national rollout programs</p>
      </div>
      <div class="summary-pill">
        <span>{filteredProjects.length} Projects</span>
      </div>
    </div>

    <!-- Category Filters -->
    <div class="filters-row">
      <div class="cat-tabs">
        {#each categories as cat}
          <button
            class="filter-chip"
            class:active={selectedCategory === cat.id}
            onclick={() => selectedCategory = cat.id}
          >
            {cat.label}
          </button>
        {/each}
      </div>

      <div class="search-wrap">
        <input
          type="text"
          placeholder="Filter by name, region, tech..."
          bind:value={searchQuery}
          class="filter-search"
        />
      </div>
    </div>
  </div>

  <!-- Projects Grid -->
  <div class="projects-grid">
    {#each filteredProjects as project (project.id)}
      <div
        class="project-card"
        class:is-active={gbeStore.selectedProject?.id === project.id}
        onclick={() => handleSelect(project)}
        role="button"
        tabindex="0"
        onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleSelect(project); }}
      >
        {#if project.media_url && !failedImages.has(project.id)}
          <div class="card-image-wrap">
            <img
              src={project.media_url}
              alt=""
              loading="lazy"
              onerror={() => handleImageError(project.id)}
            />
            <div class="img-status-overlay" class:hub={project.status === 'strategic-hub'}>
              {formatStatus(project.status)}
            </div>
            <div class="img-region-overlay">{project.region}</div>
          </div>
        {/if}

        <div class="card-body">
          <div class="card-tags-row">
            {#if !project.media_url || failedImages.has(project.id)}
              <span class="body-status-badge" class:hub={project.status === 'strategic-hub'}>
                {formatStatus(project.status)}
              </span>
              <span class="body-region-badge">{project.region}</span>
            {/if}
            <span class="tech-pill">{project.technology}</span>
          </div>

          <h3 class="card-name">{project.name}</h3>
          <p class="card-summary">{project.summary}</p>

          <!-- Impact Badges -->
          <div class="metrics-grid">
            <div class="metric-item">
              <span class="m-val">£{project.investment_gbe}M</span>
              <span class="m-lbl">GBE Direct</span>
            </div>
            <div class="metric-item">
              <span class="m-val">£{project.capital_mobilised}M</span>
              <span class="m-lbl">Mobilised</span>
            </div>
            {#if project.jobs_created > 0}
              <div class="metric-item highlight">
                <span class="m-val">{project.jobs_created.toLocaleString()}</span>
                <span class="m-lbl">Jobs</span>
              </div>
            {/if}
            {#if project.capacity_mw > 0}
              <div class="metric-item">
                <span class="m-val">{project.capacity_mw} MW</span>
                <span class="m-lbl">Clean Power</span>
              </div>
            {/if}
          </div>

          <!-- Card Actions -->
          <div class="card-footer">
            <button class="fly-btn" onclick={(e) => handleFlyTo(project, e)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
              </svg>
              <span>Fly to Location</span>
            </button>
            <span class="loc-text">{project.location_name}</span>
          </div>
        </div>
      </div>
    {/each}
  </div>
</div>

<style>
  .projects-panel {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #091322;
    color: #ffffff;
    overflow-y: auto;
    padding: 24px 32px;
  }

  .projects-panel.touch-scale {
    padding: 28px 40px;
  }

  .panel-top {
    margin-bottom: 24px;
  }

  .top-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 16px;
  }

  .title-wrap h2 {
    font-size: 1.6rem;
    font-weight: 800;
    margin: 0 0 4px 0;
    color: #ffffff;
  }

  .subtitle {
    font-size: 0.92rem;
    color: #94a3b8;
    margin: 0;
  }

  .summary-pill {
    background: rgba(0, 210, 106, 0.15);
    border: 1px solid #00d26a;
    color: #34d399;
    font-size: 0.85rem;
    font-weight: 700;
    padding: 6px 16px;
    border-radius: 20px;
  }

  .filters-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  .cat-tabs {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .filter-chip {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: #cbd5e1;
    font-size: 0.85rem;
    font-weight: 600;
    padding: 8px 16px;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .touch-scale .filter-chip {
    padding: 10px 18px;
    font-size: 0.92rem;
  }

  .filter-chip:hover {
    background: rgba(255, 255, 255, 0.15);
    color: #ffffff;
  }

  .filter-chip.active {
    background: #00d26a;
    color: #061912;
    border-color: #00d26a;
    font-weight: 800;
    box-shadow: 0 0 12px rgba(0, 210, 106, 0.4);
  }

  .filter-search {
    background: rgba(15, 23, 42, 0.8);
    border: 1px solid rgba(255, 255, 255, 0.15);
    color: #ffffff;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 0.88rem;
    width: 240px;
    outline: none;
  }

  .filter-search:focus {
    border-color: #00d26a;
  }

  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
    gap: 24px;
    padding-bottom: 40px;
  }

  .project-card {
    background: rgba(15, 27, 48, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    display: flex;
    flex-direction: column;
  }

  .project-card:hover {
    transform: translateY(-4px);
    border-color: rgba(0, 210, 106, 0.5);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 210, 106, 0.2);
  }

  .project-card.is-active {
    border-color: #00d26a;
    box-shadow: 0 0 24px rgba(0, 210, 106, 0.35);
  }

  .card-image-wrap {
    position: relative;
    height: 180px;
    overflow: hidden;
  }

  .card-image-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }

  .project-card:hover .card-image-wrap img {
    transform: scale(1.05);
  }

  .img-status-overlay {
    position: absolute;
    top: 12px;
    left: 12px;
    background: rgba(15, 23, 42, 0.85);
    backdrop-filter: blur(6px);
    color: #38bdf8;
    border: 1px solid rgba(56, 189, 248, 0.4);
    font-size: 0.7rem;
    font-weight: 800;
    padding: 3px 8px;
    border-radius: 6px;
    letter-spacing: 0.5px;
    z-index: 2;
  }

  .img-status-overlay.hub {
    background: linear-gradient(135deg, #00d26a 0%, #059669 100%);
    color: #061912;
    border: none;
  }

  .img-region-overlay {
    position: absolute;
    bottom: 12px;
    right: 12px;
    background: rgba(0, 0, 0, 0.75);
    color: #e2e8f0;
    font-size: 0.72rem;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 4px;
    z-index: 2;
  }

  .card-tags-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    flex-wrap: wrap;
  }

  .body-status-badge {
    display: inline-block;
    background: rgba(56, 189, 248, 0.15);
    color: #38bdf8;
    border: 1px solid rgba(56, 189, 248, 0.4);
    font-size: 0.68rem;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 4px;
    letter-spacing: 0.5px;
  }

  .body-status-badge.hub {
    background: linear-gradient(135deg, #00d26a 0%, #059669 100%);
    color: #061912;
    border: none;
  }

  .body-region-badge {
    display: inline-block;
    background: rgba(255, 255, 255, 0.08);
    color: #94a3b8;
    font-size: 0.72rem;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 4px;
  }

  .card-body {
    padding: 20px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .tech-pill {
    color: #34d399;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 6px;
  }

  .card-name {
    font-size: 1.15rem;
    font-weight: 800;
    margin: 0 0 8px 0;
    color: #ffffff;
    line-height: 1.3;
  }

  .card-summary {
    font-size: 0.85rem;
    color: #94a3b8;
    line-height: 1.5;
    margin: 0 0 16px 0;
    flex: 1;
  }

  .metrics-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    background: rgba(9, 19, 34, 0.8);
    border: 1px solid rgba(255, 255, 255, 0.06);
    padding: 10px;
    border-radius: 10px;
    margin-bottom: 16px;
  }

  .metric-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .m-val {
    font-size: 0.95rem;
    font-weight: 800;
    color: #f8fafc;
  }

  .metric-item.highlight .m-val {
    color: #00d26a;
  }

  .m-lbl {
    font-size: 0.65rem;
    color: #64748b;
    text-transform: uppercase;
    font-weight: 600;
    margin-top: 2px;
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 12px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }

  .fly-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(0, 210, 106, 0.12);
    border: 1px solid rgba(0, 210, 106, 0.3);
    color: #34d399;
    font-size: 0.78rem;
    font-weight: 700;
    padding: 6px 12px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .touch-scale .fly-btn {
    padding: 8px 14px;
    font-size: 0.85rem;
  }

  .fly-btn:hover {
    background: #00d26a;
    color: #061912;
  }

  .loc-text {
    font-size: 0.75rem;
    color: #64748b;
    max-width: 170px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>
