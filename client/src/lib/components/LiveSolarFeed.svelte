<script lang="ts">
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import { base } from '$app/paths';
  import { gbeStore } from '$lib/stores/gbe.svelte';

  interface Props {
    onFlyToSite?: (site: any) => void;
  }

  let { onFlyToSite }: Props = $props();

  let deliveredSchemes = $state<any[]>([]);
  let selectedCategory = $state<'all' | 'schools' | 'nhs' | 'cf' | 'mrf'>('all');
  let searchFilter = $state('');
  let displayLimit = $state(24);

  onMount(async () => {
    if (!browser) return;
    try {
      const res = await fetch(`${base}/data/gbe/delivered-schemes.json`);
      if (res.ok) {
        deliveredSchemes = await res.json();
      }
    } catch (e) {
      console.error('Failed to load delivered schemes:', e);
    }
  });

  let filteredSchemes = $derived(
    deliveredSchemes.filter((s) => {
      const matchCategory =
        selectedCategory === 'all' ||
        (selectedCategory === 'schools' && s.scheme === 'Solar on schools') ||
        (selectedCategory === 'nhs' && s.scheme === 'Solar on hospitals') ||
        (selectedCategory === 'cf' && s.scheme === 'GBE CF') ||
        (selectedCategory === 'mrf' && s.scheme === 'MRF');

      const q = searchFilter.toLowerCase().trim();
      const matchSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        (s.organization && s.organization.toLowerCase().includes(q)) ||
        (s.region && s.region.toLowerCase().includes(q)) ||
        (s.postcode && s.postcode.toLowerCase().includes(q)) ||
        (s.technology && s.technology.toLowerCase().includes(q));

      return matchCategory && matchSearch;
    })
  );

  const schoolCaseStudies = [
    {
      id: 'solar-schools-bradford-feversham',
      name: 'Feversham Primary Academy',
      location: 'Bradford, West Yorkshire',
      mediaType: 'video' as const,
      mediaUrl: '/media/videos/solar-schools-bradford-feversham.mp4',
      thumbnail: '/media/thumbnails/solar-schools-bradford-feversham.jpg',
      title: 'Solar on Schools: Feversham Primary Academy Visit',
      speaker: 'Helen Seagrave',
      description:
        'Helen Seagrave visits Feversham Primary Academy in Bradford to inspect the newly commissioned rooftop solar PV array and discuss energy bill savings with students and school leaders.',
      capacity: '65 kWp',
      annualSavings: '£9,200',
      co2Cut: '14 Tonnes/yr',
      linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7465356175765716992',
      badge: 'Pilot School Video',
    },
    {
      id: 'solar-schools-manchester-ladybarn',
      name: 'Ladybarn Primary School',
      location: 'Manchester, Greater Manchester',
      mediaType: 'video' as const,
      mediaUrl: '/media/videos/solar-schools-manchester-ladybarn.mp4',
      thumbnail: '/media/thumbnails/solar-schools-manchester-ladybarn.jpg',
      title: 'Solar on Schools: Ladybarn Primary School Tour',
      speaker: 'Dan McGrail',
      description:
        'Great British Energy CEO Dan McGrail visits Ladybarn Primary in Manchester celebrating rooftop solar installation that lowers school operating overheads and educates the next generation.',
      capacity: '50 kWp',
      annualSavings: '£7,400',
      co2Cut: '11 Tonnes/yr',
      linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7477695085309239296',
      badge: 'CEO School Visit',
    },
    {
      id: 'solar-schools-st-boniface-plymouth',
      name: 'St Boniface’s Catholic College',
      location: 'Plymouth, Devon',
      mediaType: 'image' as const,
      mediaUrl: '/media/images/solar-schools-st-boniface-plymouth.png',
      thumbnail: '/media/images/solar-schools-st-boniface-plymouth.png',
      title: 'St Boniface’s Catholic College Rooftop Solar',
      speaker: 'School Estate Team',
      description:
        'Extensive rooftop solar array at St Boniface’s Catholic College in Plymouth, generating zero-carbon electricity directly protecting school budgets from volatile utility bills.',
      capacity: '110 kWp',
      annualSavings: '£15,800',
      co2Cut: '24 Tonnes/yr',
      linkedinUrl: '',
      badge: 'Secondary College Array',
    },
    {
      id: 'solar-schools-christ-the-king',
      name: 'Christ the King RC Primary School',
      location: 'Manchester, Greater Manchester',
      mediaType: 'image' as const,
      mediaUrl: '/media/images/solar-schools-christ-the-king.jpg',
      thumbnail: '/media/images/solar-schools-christ-the-king.jpg',
      title: 'Christ the King RC Primary School Installation',
      speaker: 'Local Energy Partners',
      description:
        'Rooftop solar PV installation at Christ the King RC Primary School in Manchester powering classrooms with clean homegrown energy.',
      capacity: '45 kWp',
      annualSavings: '£6,500',
      co2Cut: '9 Tonnes/yr',
      linkedinUrl: '',
      badge: 'Primary School Installation',
    },
    {
      id: 'solar-schools-benchill-primary',
      name: 'Benchill Primary School',
      location: 'Manchester, Greater Manchester',
      mediaType: 'image' as const,
      mediaUrl: '/media/images/solar-schools-benchill-primary.jpg',
      thumbnail: '/media/images/solar-schools-benchill-primary.jpg',
      title: 'Benchill Primary School Rooftop Array',
      speaker: 'Municipal Solar Team',
      description:
        'Commercial rooftop solar installation at Benchill Primary School in Manchester generating clean local power and reinvesting utility savings into teaching resources.',
      capacity: '55 kWp',
      annualSavings: '£7,900',
      co2Cut: '12 Tonnes/yr',
      linkedinUrl: '',
      badge: 'Community Solar Array',
    },
  ];

  function openMedia(school: (typeof schoolCaseStudies)[0]) {
    gbeStore.openMediaModal({
      mediaUrl: school.mediaUrl,
      mediaType: school.mediaType,
      title: school.title,
      location: school.location,
      category: 'Solar on Schools & Hospitals',
      description: school.description,
      speaker: school.speaker,
      linkedinUrl: school.linkedinUrl,
    });
  }
</script>

<div class="solar-showcase-wrapper">
  <!-- Program Header Banner -->
  <header class="program-header">
    <div class="header-content">
      <div class="title-row">
        <span class="pill-badge">PUBLIC ESTATE DECARBONISATION</span>
        <h2>Solar on Schools &amp; Hospitals Programme</h2>
      </div>
      <p class="subtitle">
        Great British Energy is funding solar photovoltaic arrays, hybrid solar thermal systems, and
        battery storage across state schools, NHS trusts, and public buildings nationwide to
        permanently cut utility overheads.
      </p>

      <!-- KPI Ribbon -->
      <div class="program-kpis">
        <div class="kpi-card">
          <span class="val">1,000+</span>
          <span class="lbl">Target Schools &amp; Hospitals</span>
        </div>
        <div class="kpi-card highlight">
          <span class="val">£35M+</span>
          <span class="lbl">Projected Annual Bill Savings</span>
        </div>
        <div class="kpi-card">
          <span class="val">350 MW</span>
          <span class="lbl">Zero-Carbon Capacity</span>
        </div>
        <div class="kpi-card">
          <span class="val">220,000 t</span>
          <span class="lbl">Annual CO₂ Abatement</span>
        </div>
      </div>
    </div>
  </header>

  <!-- School Case Studies Section -->
  <section class="case-studies-section">
    <div class="section-title-bar">
      <h3>Active School Pilot Installations &amp; Field Visits</h3>
      <span class="section-meta">5 Verified Pilot Sites • Click to Watch Official Footage</span>
    </div>

    <div class="cards-grid">
      {#each schoolCaseStudies as school (school.id)}
        <div
          class="school-card"
          onclick={() => openMedia(school)}
          role="button"
          tabindex="0"
          onkeydown={(e) => e.key === 'Enter' && openMedia(school)}
        >
          <!-- Media Thumbnail -->
          <div class="thumbnail-wrap">
            {#if school.mediaType === 'video'}
              <img
                src={school.thumbnail}
                alt={school.name}
                class="card-video-thumb"
                loading="lazy"
              />
              <div class="video-indicator">
                <div class="play-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <span>Play Site Visit Video</span>
              </div>
            {:else}
              <img src={school.thumbnail} alt={school.name} class="card-img-thumb" loading="lazy" />
              <div class="photo-indicator">
                <span>📷 View Site Photo</span>
              </div>
            {/if}
            <span class="badge-overlay">{school.badge}</span>
          </div>

          <!-- Card Content -->
          <div class="card-body">
            <div class="card-location">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {school.location}
            </div>
            <h4 class="school-name">{school.name}</h4>
            <p class="school-desc">{school.description}</p>

            <!-- School Metrics -->
            <div class="school-metrics">
              <div class="m-item">
                <span class="m-val">{school.capacity}</span>
                <span class="m-lbl">Array Size</span>
              </div>
              <div class="m-item">
                <span class="m-val">{school.annualSavings}</span>
                <span class="m-lbl">Bill Savings</span>
              </div>
              <div class="m-item">
                <span class="m-val">{school.co2Cut}</span>
                <span class="m-lbl">CO₂ Reduced</span>
              </div>
            </div>

            {#if school.speaker}
              <div class="speaker-row">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span>Visited by {school.speaker}</span>
              </div>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  </section>

  <!-- National Delivered Schemes Directory Section (from project-data.xlsx) -->
  <section class="rollout-directory-section">
    <div class="section-title-bar">
      <div>
        <h3>National Delivered Schemes Directory</h3>
        <p class="section-sub">
          507 operational clean energy installations funded across schools, hospitals, councils, and
          community groups.
        </p>
      </div>
      <span class="section-meta">
        {filteredSchemes.length} of {deliveredSchemes.length} Sites Matching
      </span>
    </div>

    <!-- Directory Controls -->
    <div class="directory-controls">
      <div class="dir-tabs">
        <button
          class="dir-chip"
          class:active={selectedCategory === 'all'}
          onclick={() => (selectedCategory = 'all')}
        >
          All Sites (507)
        </button>
        <button
          class="dir-chip"
          class:active={selectedCategory === 'schools'}
          onclick={() => (selectedCategory = 'schools')}
        >
          🏫 Schools (245)
        </button>
        <button
          class="dir-chip"
          class:active={selectedCategory === 'nhs'}
          onclick={() => (selectedCategory = 'nhs')}
        >
          🏥 NHS Trusts (78)
        </button>
        <button
          class="dir-chip"
          class:active={selectedCategory === 'cf'}
          onclick={() => (selectedCategory = 'cf')}
        >
          👥 Community (53)
        </button>
        <button
          class="dir-chip"
          class:active={selectedCategory === 'mrf'}
          onclick={() => (selectedCategory = 'mrf')}
        >
          🏛️ Public MRF (131)
        </button>
      </div>

      <div class="dir-search-wrap">
        <input
          type="text"
          placeholder="Search 507 sites by name, trust, town, or postcode..."
          bind:value={searchFilter}
          class="dir-search-input"
        />
      </div>
    </div>

    <!-- Directory Grid -->
    <div class="directory-grid">
      {#each filteredSchemes.slice(0, displayLimit) as site (site.id)}
        <div class="site-card">
          <div class="site-card-top">
            <span class="site-badge {site.scheme}">
              {#if site.scheme === 'Solar on schools'}
                🏫 SCHOOLS SOLAR
              {:else if site.scheme === 'Solar on hospitals'}
                🏥 NHS HOSPITALS
              {:else if site.scheme === 'GBE CF'}
                👥 COMMUNITY FUND
              {:else}
                🏛️ PUBLIC RETROFIT
              {/if}
            </span>
            {#if site.region}
              <span class="site-reg">{site.region}</span>
            {/if}
          </div>

          <h4 class="site-title">{site.name}</h4>
          {#if site.organization}
            <div class="site-org">{site.organization}</div>
          {/if}

          <div class="site-stats-row">
            {#if site.capacity_kw && site.capacity_kw > 0}
              <div class="s-stat">
                <span class="s-v">{site.capacity_kw.toLocaleString()} kWp</span>
                <span class="s-l">Capacity</span>
              </div>
            {/if}
            {#if site.annual_bill_saving_gbp && site.annual_bill_saving_gbp > 0}
              <div class="s-stat highlight">
                <span class="s-v">£{Math.round(site.annual_bill_saving_gbp).toLocaleString()}</span>
                <span class="s-l">Annual Saving</span>
              </div>
            {:else if site.total_bill_saving_gbp && site.total_bill_saving_gbp > 0}
              <div class="s-stat highlight">
                <span class="s-v">£{Math.round(site.total_bill_saving_gbp).toLocaleString()}</span>
                <span class="s-l">Lifetime Saving</span>
              </div>
            {:else if site.grant_gbp && site.grant_gbp > 0}
              <div class="s-stat">
                <span class="s-v">£{Math.round(site.grant_gbp).toLocaleString()}</span>
                <span class="s-l">Public Grant</span>
              </div>
            {/if}
          </div>

          <div class="site-foot">
            <span class="site-postcode">{site.postcode}</span>
            {#if onFlyToSite}
              <button
                class="map-jump-btn"
                onclick={() => onFlyToSite?.(site)}
                title="View site location and details on interactive map"
              >
                <span>View on Map</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </button>
            {/if}
          </div>
        </div>
      {/each}
    </div>

    {#if filteredSchemes.length > displayLimit}
      <div class="load-more-row">
        <button class="load-more-btn" onclick={() => (displayLimit += 36)}>
          Show More Sites ({filteredSchemes.length - displayLimit} remaining)
        </button>
      </div>
    {/if}
  </section>
</div>

<style>
  .solar-showcase-wrapper {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #041026;
    color: #ffffff;
    overflow-y: auto;
    padding: 24px 32px;
    gap: 28px;
  }

  .program-header {
    background: linear-gradient(135deg, rgba(0, 52, 121, 0.45) 0%, #081d3d 100%);
    border: 1px solid rgba(80, 176, 191, 0.3);
    border-radius: 16px;
    padding: 28px 32px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
  }

  .header-content {
    max-width: 1200px;
    margin: 0 auto;
  }

  .title-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;
    flex-wrap: wrap;
  }

  .pill-badge {
    background: rgba(76, 164, 93, 0.15);
    color: #4ca45d;
    border: 1px solid rgba(76, 164, 93, 0.45);
    font-size: 0.72rem;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 999px;
    letter-spacing: 0.04em;
  }

  h2 {
    font-size: 1.8rem;
    font-weight: 800;
    color: #ffffff;
    margin: 0;
    letter-spacing: -0.02em;
  }

  .subtitle {
    color: #94a3b8;
    font-size: 1rem;
    line-height: 1.6;
    max-width: 900px;
    margin: 0 0 24px 0;
  }

  .program-kpis {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
  }

  .kpi-card {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 12px;
    padding: 16px 20px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .kpi-card.highlight {
    background: rgba(76, 164, 93, 0.12);
    border-color: rgba(76, 164, 93, 0.4);
  }

  .kpi-card.highlight .val {
    color: #4ca45d;
  }

  .kpi-card .val {
    font-size: 1.6rem;
    font-weight: 800;
    color: #f8fafc;
  }

  .kpi-card .lbl {
    font-size: 0.75rem;
    color: #94a3b8;
    text-transform: uppercase;
    font-weight: 600;
    letter-spacing: 0.02em;
  }

  .case-studies-section {
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .section-title-bar {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
  }

  .section-title-bar h3 {
    font-size: 1.3rem;
    font-weight: 700;
    color: #f8fafc;
    margin: 0;
  }

  .section-meta {
    font-size: 0.85rem;
    color: #4ca45d;
    font-weight: 600;
  }

  .cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 20px;
  }

  .school-card {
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

  .school-card:hover {
    transform: translateY(-3px);
    border-color: rgba(76, 164, 93, 0.5);
    box-shadow:
      0 12px 28px rgba(0, 0, 0, 0.5),
      0 0 0 1px rgba(76, 164, 93, 0.25);
  }

  .thumbnail-wrap {
    position: relative;
    width: 100%;
    height: 180px;
    background: #000000;
    overflow: hidden;
  }

  .card-video-thumb,
  .card-img-thumb {
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
    opacity: 0.85;
    transition:
      transform 0.3s ease,
      opacity 0.3s ease;
  }

  .school-card:hover .card-video-thumb,
  .school-card:hover .card-img-thumb {
    transform: scale(1.03);
    opacity: 1;
  }

  .video-indicator {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: rgba(4, 16, 38, 0.5);
    color: #ffffff;
    font-size: 0.82rem;
    font-weight: 700;
    transition: background 0.2s ease;
  }

  .school-card:hover .video-indicator {
    background: rgba(4, 16, 38, 0.3);
  }

  .play-icon {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #4ca45d;
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 14px rgba(76, 164, 93, 0.6);
    transition: transform 0.2s ease;
  }

  .school-card:hover .play-icon {
    transform: scale(1.12);
  }

  .photo-indicator {
    position: absolute;
    bottom: 10px;
    right: 10px;
    background: rgba(4, 16, 38, 0.85);
    padding: 4px 10px;
    border-radius: 6px;
    font-size: 0.75rem;
    font-weight: 600;
    color: #f1f5f9;
    border: 1px solid rgba(255, 255, 255, 0.15);
  }

  .badge-overlay {
    position: absolute;
    top: 10px;
    left: 10px;
    background: rgba(4, 16, 38, 0.85);
    color: #50b0bf;
    border: 1px solid rgba(80, 176, 191, 0.4);
    font-size: 0.7rem;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 6px;
    text-transform: uppercase;
  }

  .card-body {
    padding: 16px;
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 8px;
  }

  .card-location {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 0.75rem;
    color: #4ca45d;
    font-weight: 600;
  }

  .school-name {
    font-size: 1.15rem;
    font-weight: 700;
    color: #ffffff;
    margin: 0;
    line-height: 1.3;
  }

  .school-desc {
    font-size: 0.85rem;
    color: #94a3b8;
    line-height: 1.5;
    margin: 0;
    flex: 1;
  }

  .school-metrics {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    padding: 8px;
    gap: 6px;
    margin-top: 4px;
  }

  .m-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .m-val {
    font-size: 0.95rem;
    font-weight: 700;
    color: #f1f5f9;
  }

  .m-lbl {
    font-size: 0.65rem;
    color: #64748b;
    text-transform: uppercase;
    font-weight: 600;
  }

  .speaker-row {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.75rem;
    color: #50b0bf;
    font-weight: 600;
    margin-top: 4px;
  }

  /* National Rollout Directory Styles */
  .rollout-directory-section {
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 18px;
    padding-top: 20px;
    border-top: 1px solid rgba(80, 176, 191, 0.2);
  }

  .section-sub {
    font-size: 0.88rem;
    color: #94a3b8;
    margin: 4px 0 0 0;
  }

  .directory-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
  }

  .dir-tabs {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .dir-chip {
    background: #081d3d;
    border: 1px solid rgba(80, 176, 191, 0.25);
    color: #cbd5e1;
    font-size: 0.78rem;
    font-weight: 700;
    padding: 6px 14px;
    border-radius: 999px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .dir-chip:hover {
    border-color: #50b0bf;
    color: #ffffff;
    background: rgba(80, 176, 191, 0.15);
  }

  .dir-chip.active {
    background: #4ca45d;
    color: #ffffff;
    border-color: #4ca45d;
    box-shadow: 0 4px 14px rgba(76, 164, 93, 0.35);
  }

  .dir-search-wrap {
    flex: 1;
    min-width: 260px;
    max-width: 420px;
  }

  .dir-search-input {
    width: 100%;
    background: #081d3d;
    border: 1px solid rgba(80, 176, 191, 0.25);
    border-radius: 8px;
    padding: 8px 14px;
    color: #ffffff;
    font-size: 0.82rem;
    outline: none;
    transition: border-color 0.15s ease;
  }

  .dir-search-input:focus {
    border-color: #4ca45d;
  }

  .directory-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
  }

  .site-card {
    background: #081d3d;
    border: 1px solid rgba(80, 176, 191, 0.2);
    border-radius: 12px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    transition:
      border-color 0.15s ease,
      transform 0.15s ease;
  }

  .site-card:hover {
    border-color: rgba(76, 164, 93, 0.5);
    transform: translateY(-2px);
  }

  .site-card-top {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

  .site-badge {
    font-size: 0.65rem;
    font-weight: 800;
    padding: 2px 7px;
    border-radius: 4px;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    background: rgba(80, 176, 191, 0.15);
    color: #50b0bf;
    border: 1px solid rgba(80, 176, 191, 0.3);
  }

  .site-badge.Solar.on.schools {
    background: rgba(76, 164, 93, 0.15);
    color: #4ca45d;
    border-color: rgba(76, 164, 93, 0.35);
  }

  .site-reg {
    font-size: 0.72rem;
    color: #8fa4bc;
    font-weight: 600;
    line-height: 1.3;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 100%;
  }

  .site-title {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 700;
    color: #ffffff;
    line-height: 1.35;
  }

  .site-org {
    font-size: 0.74rem;
    color: #94a3b8;
    font-weight: 600;
    line-height: 1.3;
  }

  .site-stats-row {
    display: flex;
    gap: 8px;
    background: rgba(4, 16, 38, 0.7);
    border: 1px solid rgba(80, 176, 191, 0.12);
    border-radius: 8px;
    padding: 8px 10px;
    margin-top: auto;
  }

  .s-stat {
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .s-stat .s-v {
    font-size: 0.88rem;
    font-weight: 800;
    color: #ffffff;
  }

  .s-stat.highlight .s-v {
    color: #4ca45d;
  }

  .s-stat .s-l {
    font-size: 0.62rem;
    color: #94a3b8;
    text-transform: uppercase;
    font-weight: 600;
  }

  .site-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding-top: 8px;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
  }

  .site-postcode {
    font-size: 0.72rem;
    color: #64748b;
    font-family: monospace;
    font-weight: 600;
  }

  .map-jump-btn {
    background: rgba(76, 164, 93, 0.15);
    border: 1px solid rgba(76, 164, 93, 0.4);
    color: #4ca45d;
    font-size: 0.72rem;
    font-weight: 700;
    padding: 4px 9px;
    border-radius: 6px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    transition: all 0.15s ease;
  }

  .map-jump-btn:hover {
    background: #4ca45d;
    color: #ffffff;
  }

  .load-more-row {
    display: flex;
    justify-content: center;
    padding: 16px 0;
  }

  .load-more-btn {
    background: #081d3d;
    border: 1px solid rgba(80, 176, 191, 0.35);
    color: #50b0bf;
    font-size: 0.82rem;
    font-weight: 700;
    padding: 8px 24px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .load-more-btn:hover {
    background: rgba(80, 176, 191, 0.2);
    color: #ffffff;
    border-color: #50b0bf;
  }
</style>
