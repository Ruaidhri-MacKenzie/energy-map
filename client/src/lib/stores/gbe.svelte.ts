import { browser } from '$app/environment';
import {
  FALLBACK_GBE_PROJECTS,
  FALLBACK_GBE_TARGETS,
  FALLBACK_GBE_SOLAR_SITES,
  FALLBACK_GBE_VERTICALS,
  FALLBACK_GBE_PARTNERSHIPS,
  type GbeProject,
  type GbeTarget,
  type GbeLiveSolarSite,
  type GbeVertical,
  type GbePartnership
} from '$lib/utils/gbeData';

export type DisplayTab = 'map' | 'projects' | 'impact' | 'solar' | 'verticals' | 'about';

class GbeStore {
  activeTab = $state<DisplayTab>('map');
  selectedProject = $state<GbeProject | null>(null);
  selectedVertical = $state<GbeVertical | null>(null);
  
  projects = $state<GbeProject[]>(FALLBACK_GBE_PROJECTS);
  targets = $state<GbeTarget[]>(FALLBACK_GBE_TARGETS);
  solarSites = $state<GbeLiveSolarSite[]>(FALLBACK_GBE_SOLAR_SITES);
  solarSummary = $state<{
    total_sites: number;
    total_capacity_kw: number;
    total_current_generation_kw: number;
    total_daily_kwh: number;
    total_annual_savings_gbp: number;
  }>({
    total_sites: 13,
    total_capacity_kw: 4850,
    total_current_generation_kw: 1420.5,
    total_daily_kwh: 24260,
    total_annual_savings_gbp: 993500
  });
  
  verticals = $state<GbeVertical[]>(FALLBACK_GBE_VERTICALS);
  partnerships = $state<GbePartnership[]>(FALLBACK_GBE_PARTNERSHIPS);
  stats = $state<any>(null);
  
  // Touch-table & kiosk state
  isAttractMode = $state<boolean>(false);
  touchTableMode = $state<boolean>(true);
  highContrast = $state<boolean>(false);
  filterCategory = $state<string>('all');
  
  // Idle timer for touch table screensaver
  private idleTimeoutId: any = null;
  private readonly IDLE_DELAY_MS = 90000; // 90 seconds
  private solarIntervalId: any = null;

  constructor() {
    if (browser) {
      this.initData();
      this.initIdleTimer();
      this.startSolarLiveTelemetry();
    }
  }

  async initData() {
    try {
      const [projRes, tgtRes, solarRes, vertRes, partRes, statsRes] = await Promise.allSettled([
        fetch('/api/gbe/projects').then(r => r.ok ? r.json() : null),
        fetch('/api/gbe/targets').then(r => r.ok ? r.json() : null),
        fetch('/api/gbe/live-solar').then(r => r.ok ? r.json() : null),
        fetch('/api/gbe/verticals').then(r => r.ok ? r.json() : null),
        fetch('/api/gbe/partnerships').then(r => r.ok ? r.json() : null),
        fetch('/api/gbe/stats').then(r => r.ok ? r.json() : null)
      ]);

      if (projRes.status === 'fulfilled' && projRes.value?.projects) {
        this.projects = projRes.value.projects;
      }
      if (tgtRes.status === 'fulfilled' && tgtRes.value) {
        this.targets = tgtRes.value;
      }
      if (solarRes.status === 'fulfilled' && solarRes.value) {
        this.solarSites = solarRes.value.sites;
        this.solarSummary = solarRes.value.summary;
      }
      if (vertRes.status === 'fulfilled' && vertRes.value) {
        this.verticals = vertRes.value;
      }
      if (partRes.status === 'fulfilled' && partRes.value) {
        this.partnerships = partRes.value;
      }
      if (statsRes.status === 'fulfilled' && statsRes.value) {
        this.stats = statsRes.value;
      }
    } catch {
      // Fallbacks already in place
    }
  }

  startSolarLiveTelemetry() {
    if (!browser) return;
    if (this.solarIntervalId) clearInterval(this.solarIntervalId);

    this.solarIntervalId = setInterval(() => {
      // Live jitter simulation for dynamic touch table counters
      const jitterFactor = 0.98 + Math.random() * 0.04;
      this.solarSummary = {
        ...this.solarSummary,
        total_current_generation_kw: +(this.solarSummary.total_current_generation_kw * jitterFactor).toFixed(1),
        total_daily_kwh: +(this.solarSummary.total_daily_kwh + Math.random() * 0.5).toFixed(1)
      };
    }, 3500);
  }

  initIdleTimer() {
    if (!browser) return;
    const resetIdle = () => {
      if (this.isAttractMode) {
        this.isAttractMode = false;
      }
      clearTimeout(this.idleTimeoutId);
      this.idleTimeoutId = setTimeout(() => {
        this.isAttractMode = true;
      }, this.IDLE_DELAY_MS);
    };

    window.addEventListener('pointerdown', resetIdle, { passive: true });
    window.addEventListener('keydown', resetIdle, { passive: true });
    window.addEventListener('touchstart', resetIdle, { passive: true });
    resetIdle();
  }

  setTab(tab: DisplayTab) {
    this.activeTab = tab;
    this.isAttractMode = false;
  }

  selectProject(proj: GbeProject | null) {
    this.selectedProject = proj;
    if (proj) {
      this.isAttractMode = false;
    }
  }

  selectVertical(vert: GbeVertical | null) {
    this.selectedVertical = vert;
    this.activeTab = 'verticals';
    this.isAttractMode = false;
  }

  toggleTouchTableMode() {
    this.touchTableMode = !this.touchTableMode;
  }

  toggleHighContrast() {
    this.highContrast = !this.highContrast;
  }

  setFilter(cat: string) {
    this.filterCategory = cat;
  }

  wakeFromAttract() {
    this.isAttractMode = false;
  }
}

export const gbeStore = new GbeStore();
