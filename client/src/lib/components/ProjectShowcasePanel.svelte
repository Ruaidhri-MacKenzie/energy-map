<script lang="ts">
  import { onMount } from 'svelte';
  import { gbeStore } from '$lib/stores/gbe.svelte';
  import { type GbeProject, type GbeCommsItem, getVideoThumbnail } from '$lib/utils/gbeData';

  interface Props {
    onFlyToProject?: (project: GbeProject) => void;
  }

  let { onFlyToProject }: Props = $props();

  let selectedCategory = $state<string>('all');
  let searchQuery = $state<string>('');

  onMount(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    if (cat === 'media' || cat === 'Comms') {
      selectedCategory = 'Comms';
    }
  });

  const categories = [
    { id: 'all', label: 'Projects' },
    { id: 'Comms', label: 'Media' },
  ];

  function getMediaPriority(item: GbeCommsItem): number {
    const text = `${item.speaker || ''} ${item.title || ''} ${item.description || ''}`.toLowerCase();
    const isChair = text.includes('juergen') || text.includes('jürgen') || text.includes('chair');
    const isCeo = text.includes('dan mcgrail') || text.includes('ceo');

    if (item.mediaType === 'video') {
      if (isChair) return 1; // Chair videos first
      if (isCeo) return 2;   // CEO videos second
      return 3;             // Other videos
    }
    // Photos
    if (isChair) return 4;
    if (isCeo) return 5;
    return 6;
  }

  let filteredComms = $derived(
    gbeStore.comms
      .filter((c) => {
        const q = searchQuery.toLowerCase().trim();
        return (
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.speaker.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => getMediaPriority(a) - getMediaPriority(b))
  );

  let filteredProjects = $derived(
    gbeStore.projects
      .filter((p) => {
        const matchSearch =
          searchQuery.trim() === '' ||
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.technology.toLowerCase().includes(searchQuery.toLowerCase());

        return matchSearch;
      })
      .sort((a, b) => {
        const aIsHq = a.slug === 'gbe-hq-aberdeen' || a.status === 'strategic-hub';
        const bIsHq = b.slug === 'gbe-hq-aberdeen' || b.status === 'strategic-hub';
        if (aIsHq && !bIsHq) return -1;
        if (!aIsHq && bIsHq) return 1;
        return 0;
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
        <p class="subtitle">
          Confirmed capital commitments, pioneer demonstrators, and national rollout programmes.
        </p>
      </div>
    </div>

    <!-- Category Filters -->
    <div class="filters-row">
      <div class="cat-tabs">
        {#each categories as cat}
          <button
            class="filter-chip"
            class:active={selectedCategory === cat.id}
            onclick={() => (selectedCategory = cat.id)}
          >
            {cat.label}
          </button>
        {/each}
      </div>

      <div class="search-wrap">
        <input
          type="text"
          placeholder={selectedCategory === 'Comms'
            ? 'Search media by title, speaker, location...'
            : 'Filter by name, region, tech...'}
          bind:value={searchQuery}
          class="filter-search"
        />
      </div>
    </div>
  </div>

  {#if selectedCategory === 'Comms'}
    <!-- Official Communications & Field Visits Grid -->
    <div class="comms-grid">
      {#each filteredComms as item (item.id)}
        <div
          class="comm-card"
          onclick={() => gbeStore.openMediaModal(item)}
          role="button"
          tabindex="0"
          onkeydown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') gbeStore.openMediaModal(item);
          }}
        >
          <div class="comm-thumb-wrap">
            {#if item.mediaType === 'video'}
              <img
                src={getVideoThumbnail(item.mediaUrl)}
                alt={item.title}
                class="comm-thumb-media"
                loading="lazy"
              />
              <div class="video-pill">
                <div class="play-mini-circle">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <span>Play Video</span>
              </div>
            {:else}
              <img src={item.mediaUrl} alt={item.title} class="comm-thumb-media" loading="lazy" />
              <div class="photo-pill">
                <span>📷 Photo</span>
              </div>
            {/if}
            <span class="comm-loc-badge">{item.location}</span>
          </div>

          <div class="comm-body">
            <div class="comm-header-row">
              <span class="comm-cat-label">{item.category}</span>
              {#if item.speaker}
                <span class="comm-speaker">👤 {item.speaker}</span>
              {/if}
            </div>
            <h4 class="comm-title">{item.title}</h4>
            <p class="comm-desc">{item.description}</p>

            <div class="comm-footer">
              <span class="play-action-text"
                >{item.mediaType === 'video' ? '▶ Watch Video Footage' : '🔍 View Full Image'}</span
              >
              {#if item.linkedinUrl}
                <span class="card-qr-tag" title="View LinkedIn QR code in player">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.88a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z"
                    />
                  </svg>
                  <span>LinkedIn</span>
                </span>
              {/if}
            </div>
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <!-- Projects Grid -->
    <div class="projects-grid">
      {#each filteredProjects as project (project.id)}
        <div
          class="project-card"
          onclick={() => handleSelect(project)}
          role="button"
          tabindex="0"
          onkeydown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleSelect(project);
          }}
        >
          {#if project.media_url && !failedImages.has(project.id)}
            <div class="card-image-wrap">
              <img
                src={getVideoThumbnail(project.media_url)}
                alt=""
                loading="lazy"
                onerror={() => handleImageError(project.id)}
              />
              <div class="img-status-overlay" class:hub={project.status === 'strategic-hub'}>
                {formatStatus(project.status)}
              </div>
              {#if project.video_url}
                <button
                  class="card-play-overlay"
                  onclick={(e) => {
                    e.stopPropagation();
                    gbeStore.openMediaModal({
                      mediaUrl: project.video_url!,
                      mediaType: 'video',
                      title: project.name,
                      location: project.location_name,
                      category: project.category,
                      description: project.summary,
                    });
                  }}
                  aria-label="Play video"
                >
                  <div class="play-circle-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </div>
                  <span>Watch Video</span>
                </button>
              {/if}
            </div>
          {/if}

          <div class="card-body">
            <div class="card-tags-row">
              {#if !project.media_url || failedImages.has(project.id)}
                <span class="body-status-badge" class:hub={project.status === 'strategic-hub'}>
                  {formatStatus(project.status)}
                </span>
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
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                </svg>
                <span>View on Map</span>
              </button>
              {#if project.video_url}
                <button
                  class="fly-btn video-action-btn"
                  onclick={(e) => {
                    e.stopPropagation();
                    gbeStore.openMediaModal({
                      mediaUrl: project.video_url!,
                      mediaType: 'video',
                      title: project.name,
                      location: project.location_name,
                      category: project.category,
                      description: project.summary,
                    });
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                  <span>Watch Video</span>
                </button>
              {/if}
            </div>
          </div>
        </div>
      {/each}
    </div>
  {/if}
</div>

<style>
  .projects-panel {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #041026;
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
    background: #4ca45d;
    color: #ffffff;
    border-color: #4ca45d;
    font-weight: 800;
    box-shadow: 0 0 12px rgba(76, 164, 93, 0.4);
  }

  .filter-search {
    background: rgba(0, 31, 77, 0.6);
    border: 1px solid rgba(80, 176, 191, 0.3);
    color: #ffffff;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 0.88rem;
    width: 240px;
    outline: none;
  }

  .filter-search:focus {
    border-color: #4ca45d;
  }

  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
    gap: 24px;
    padding-bottom: 40px;
  }

  .project-card {
    background: #081d3d;
    border: 1px solid rgba(80, 176, 191, 0.2);
    border-radius: 16px;
    overflow: hidden;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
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
    pointer-events: none;
    transition: transform 0.3s ease;
  }

  .project-card:hover .card-image-wrap img {
    transform: scale(1.04);
  }

  .img-status-overlay {
    position: absolute;
    top: 12px;
    left: 12px;
    background: rgba(4, 16, 38, 0.85);
    backdrop-filter: blur(6px);
    color: #50b0bf;
    border: 1px solid rgba(80, 176, 191, 0.4);
    font-size: 0.7rem;
    font-weight: 800;
    padding: 3px 8px;
    border-radius: 6px;
    letter-spacing: 0.5px;
    z-index: 2;
  }

  .img-status-overlay.hub {
    background: #4ca45d;
    color: #ffffff;
    font-weight: 800;
    border: none;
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
    background: rgba(80, 176, 191, 0.15);
    color: #50b0bf;
    border: 1px solid rgba(80, 176, 191, 0.4);
    font-size: 0.68rem;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 4px;
    letter-spacing: 0.5px;
  }

  .body-status-badge.hub {
    background: #4ca45d;
    color: #ffffff;
    border: none;
  }

  .card-body {
    padding: 20px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .tech-pill {
    color: #4ca45d;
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
    background: rgba(4, 16, 38, 0.8);
    border: 1px solid rgba(80, 176, 191, 0.15);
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
    color: #4ca45d;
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
    gap: 10px;
    padding-top: 12px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }

  .fly-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(76, 164, 93, 0.15);
    border: 1px solid rgba(76, 164, 93, 0.4);
    color: #4ca45d;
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
    background: #4ca45d;
    color: #ffffff;
  }

  .card-play-overlay {
    position: absolute;
    bottom: 8px;
    right: 8px;
    background: rgba(0, 31, 77, 0.85);
    border: 1px solid rgba(76, 164, 93, 0.4);
    color: #ffffff;
    font-size: 0.75rem;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 999px;
    display: flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    backdrop-filter: blur(4px);
    transition: all 0.2s ease;
  }

  .card-play-overlay:hover {
    background: #4ca45d;
    color: #ffffff;
    transform: scale(1.05);
  }

  .play-circle-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #4ca45d;
  }

  .card-play-overlay:hover .play-circle-icon {
    color: #ffffff;
  }

  .video-action-btn {
    background: rgba(80, 176, 191, 0.12);
    border-color: rgba(80, 176, 191, 0.35);
    color: #50b0bf;
  }

  .video-action-btn:hover {
    background: #50b0bf;
    color: #001a0a;
  }

  /* Comms Grid Styles */
  .comms-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 20px;
  }

  .comm-card {
    background: #081d3d;
    border: 1px solid rgba(80, 176, 191, 0.2);
    border-radius: 14px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    cursor: pointer;
    transition:
      transform 0.2s ease,
      border-color 0.2s ease,
      box-shadow 0.2s ease;
  }

  .comm-card:hover {
    transform: translateY(-3px);
    border-color: rgba(76, 164, 93, 0.5);
    box-shadow:
      0 12px 28px rgba(0, 0, 0, 0.5),
      0 0 0 1px rgba(76, 164, 93, 0.25);
  }

  .comm-thumb-wrap {
    position: relative;
    width: 100%;
    height: 180px;
    background: #000;
    overflow: hidden;
  }

  .comm-thumb-media {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.88;
    pointer-events: none;
    transition:
      transform 0.3s ease,
      opacity 0.3s ease;
  }

  .comm-card:hover .comm-thumb-media {
    transform: scale(1.04);
    opacity: 1;
  }

  .video-pill,
  .photo-pill {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: rgba(4, 16, 38, 0.45);
    color: #ffffff;
    font-size: 0.82rem;
    font-weight: 700;
    transition: background 0.2s ease;
  }

  .photo-pill {
    inset: auto;
    bottom: 8px;
    right: 8px;
    background: rgba(4, 16, 38, 0.85);
    padding: 4px 10px;
    border-radius: 6px;
    border: 1px solid rgba(255, 255, 255, 0.15);
  }

  .comm-card:hover .video-pill {
    background: rgba(4, 16, 38, 0.25);
  }

  .play-mini-circle {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #4ca45d;
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(76, 164, 93, 0.6);
    transition: transform 0.2s ease;
  }

  .comm-card:hover .play-mini-circle {
    transform: scale(1.12);
  }

  .comm-loc-badge {
    position: absolute;
    top: 8px;
    left: 8px;
    background: rgba(0, 31, 77, 0.85);
    color: #4ca45d;
    border: 1px solid rgba(76, 164, 93, 0.4);
    font-size: 0.72rem;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 6px;
    text-transform: uppercase;
  }

  .comm-body {
    padding: 16px;
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 8px;
  }

  .comm-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    flex-wrap: wrap;
  }

  .comm-cat-label {
    font-size: 0.72rem;
    color: #50b0bf;
    font-weight: 700;
    text-transform: uppercase;
  }

  .comm-speaker {
    font-size: 0.72rem;
    color: #94a3b8;
    font-weight: 600;
  }

  .comm-title {
    font-size: 1.05rem;
    font-weight: 700;
    color: #ffffff;
    margin: 0;
    line-height: 1.35;
  }

  .comm-desc {
    font-size: 0.84rem;
    color: #94a3b8;
    line-height: 1.5;
    margin: 0;
    flex: 1;
  }

  .comm-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: 8px;
    padding-top: 10px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }

  .play-action-text {
    font-size: 0.78rem;
    color: #4ca45d;
    font-weight: 700;
  }

  .card-qr-tag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.72rem;
    color: #50b0bf;
    font-weight: 700;
    padding: 3px 8px;
    background: rgba(80, 176, 191, 0.12);
    border: 1px solid rgba(80, 176, 191, 0.3);
    border-radius: 4px;
  }
</style>
