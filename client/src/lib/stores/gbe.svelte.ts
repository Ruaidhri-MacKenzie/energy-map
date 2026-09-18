import { browser } from '$app/environment';
import { base } from '$app/paths';
import {
  FALLBACK_GBE_PROJECTS,
  FALLBACK_GBE_TARGETS,
  FALLBACK_GBE_VERTICALS,
  FALLBACK_GBE_PARTNERSHIPS,
  type GbeProject,
  type GbeTarget,
  type GbeVertical,
  type GbePartnership,
  type GbeCommsItem,
} from '$lib/utils/gbeData';

export type DisplayTab = 'map' | 'projects' | 'impact' | 'solar' | 'verticals' | 'about';

class GbeStore {
  activeTab = $state<DisplayTab>('map');
  selectedProject = $state<GbeProject | null>(null);
  selectedVertical = $state<GbeVertical | null>(null);

  projects = $state<GbeProject[]>(FALLBACK_GBE_PROJECTS);
  targets = $state<GbeTarget[]>(FALLBACK_GBE_TARGETS);

  verticals = $state<GbeVertical[]>(FALLBACK_GBE_VERTICALS);
  partnerships = $state<GbePartnership[]>(FALLBACK_GBE_PARTNERSHIPS);
  comms = $state<GbeCommsItem[]>([]);
  stats = $state<any>(null);

  // Active media viewer modal (video player / high-res photo)
  activeMediaModal = $state<GbeCommsItem | null>(null);

  // Touch-table & kiosk state
  isAttractMode = $state<boolean>(false);
  touchTableMode = $state<boolean>(true);
  highContrast = $state<boolean>(false);
  filterCategory = $state<string>('all');
  isFullscreen = $state<boolean>(false);

  // Idle timer for touch table screensaver
  private idleTimeoutId: any = null;
  private readonly IDLE_DELAY_MS = 90000; // 90 seconds

  private static readonly CACHE_KEY = 'gbe_data_cache_v2';

  constructor() {
    if (browser) {
      this.loadCachedData();
      this.initData();
      this.initFullscreenListener();
      // this.initIdleTimer(); // Attract loop disabled — uncomment to re-enable
    }
  }

  private loadCachedData() {
    try {
      // Clean up legacy cache key that may hold obsolete Unsplash URLs
      localStorage.removeItem('gbe_data_cache');

      const raw = localStorage.getItem(GbeStore.CACHE_KEY);
      if (!raw) return;
      const cached = JSON.parse(raw);
      if (cached.projects?.length) {
        this.projects = cached.projects.map((p: GbeProject) => ({
          ...p,
          media_url:
            p.media_url && p.media_url.includes('unsplash.com')
              ? '/media/images/gbe-hq-marischal-square.jpg'
              : p.media_url,
        }));
      }
      if (cached.targets?.length) this.targets = cached.targets;
      if (cached.verticals?.length) {
        this.verticals = cached.verticals.map((v: GbeVertical) => ({
          ...v,
          image_url:
            v.image_url && v.image_url.includes('unsplash.com')
              ? '/media/images/gbe-hq-marischal-square.jpg'
              : v.image_url,
        }));
      }
      if (cached.partnerships?.length) this.partnerships = cached.partnerships;
      if (cached.comms?.length) this.comms = cached.comms;
      if (cached.stats) this.stats = cached.stats;
    } catch {
      // Cache corrupt or unavailable — hardcoded fallbacks remain
    }
  }

  private saveToCache() {
    try {
      const data = {
        projects: this.projects,
        targets: this.targets,
        verticals: this.verticals,
        partnerships: this.partnerships,
        comms: this.comms,
        stats: this.stats,
        cachedAt: new Date().toISOString(),
      };
      localStorage.setItem(GbeStore.CACHE_KEY, JSON.stringify(data));
    } catch {
      // Storage full or unavailable — silent fail
    }
  }

  async initData() {
    try {
      const [projRes, tgtRes, vertRes, partRes, statsRes, commsRes] = await Promise.allSettled([
        fetch(`${base}/data/gbe/projects.json`).then((r) => (r.ok ? r.json() : null)),
        fetch(`${base}/data/gbe/targets.json`).then((r) => (r.ok ? r.json() : null)),
        fetch(`${base}/data/gbe/verticals.json`).then((r) => (r.ok ? r.json() : null)),
        fetch(`${base}/data/gbe/partnerships.json`).then((r) => (r.ok ? r.json() : null)),
        fetch(`${base}/data/gbe/stats.json`).then((r) => (r.ok ? r.json() : null)),
        fetch(`${base}/data/gbe/comms.json`).then((r) => (r.ok ? r.json() : null)),
      ]);

      let anyUpdated = false;

      if (projRes.status === 'fulfilled' && projRes.value) {
        if (projRes.value.features?.length) {
          this.projects = projRes.value.features.map((f: any) => f.properties);
          anyUpdated = true;
        } else if (projRes.value.projects?.length) {
          this.projects = projRes.value.projects;
          anyUpdated = true;
        }
      }
      if (tgtRes.status === 'fulfilled' && tgtRes.value) {
        this.targets = tgtRes.value;
        anyUpdated = true;
      }
      if (vertRes.status === 'fulfilled' && vertRes.value) {
        this.verticals = vertRes.value;
        anyUpdated = true;
      }
      if (partRes.status === 'fulfilled' && partRes.value) {
        this.partnerships = partRes.value;
        anyUpdated = true;
      }
      if (statsRes.status === 'fulfilled' && statsRes.value) {
        this.stats = statsRes.value;
        anyUpdated = true;
      }
      if (commsRes.status === 'fulfilled' && Array.isArray(commsRes.value)) {
        this.comms = commsRes.value;
        anyUpdated = true;
      }

      if (anyUpdated) {
        this.saveToCache();
      }
    } catch {
      // Cached or fallback data already in place
    }
  }

  openMediaModal(
    item:
      | GbeCommsItem
      | {
          mediaUrl: string;
          title?: string;
          description?: string;
          location?: string;
          category?: string;
          speaker?: string;
          linkedinUrl?: string;
          mediaType?: 'video' | 'image';
        }
  ) {
    this.activeMediaModal = {
      id: (item as any).id || 'custom-media',
      title: item.title || '',
      description: item.description || '',
      location: item.location || '',
      category: item.category || '',
      speaker: (item as any).speaker || '',
      linkedinUrl: (item as any).linkedinUrl || '',
      itemType: (item as any).itemType || '',
      mediaType: item.mediaType || (item.mediaUrl.endsWith('.mp4') ? 'video' : 'image'),
      mediaUrl: item.mediaUrl,
    };
  }

  closeMediaModal() {
    this.activeMediaModal = null;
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

  private initFullscreenListener() {
    if (!browser) return;

    const checkIsFullscreen = (): boolean => {
      const hasNativeFs = !!(
        document.fullscreenElement || (document as any).webkitFullscreenElement
      );
      let isDisplayFs = false;
      try {
        isDisplayFs = window.matchMedia('(display-mode: fullscreen)').matches;
      } catch {}
      const isWindowFs = Math.abs(window.innerHeight - window.screen.height) <= 4;
      return hasNativeFs || isDisplayFs || isWindowFs;
    };

    const updateFs = () => {
      const active = checkIsFullscreen();
      this.isFullscreen = active;
      document.documentElement.classList.toggle('is-fullscreen', active);
      document.body.classList.toggle('is-fullscreen', active);
    };

    document.addEventListener('fullscreenchange', updateFs);
    document.addEventListener('webkitfullscreenchange', updateFs);

    try {
      const mql = window.matchMedia('(display-mode: fullscreen)');
      mql.addEventListener('change', updateFs);
    } catch {}

    window.addEventListener('resize', updateFs);

    window.addEventListener('keydown', (e) => {
      if (e.key === 'F11') {
        setTimeout(updateFs, 100);
        setTimeout(updateFs, 300);
        setTimeout(updateFs, 600);
      }
    });

    updateFs();
  }

  toggleFullscreen() {
    if (!browser) return;
    const isCurrentlyFs =
      this.isFullscreen ||
      !!document.fullscreenElement ||
      !!(document as any).webkitFullscreenElement;

    if (!isCurrentlyFs) {
      this.isFullscreen = true;
      document.documentElement.classList.add('is-fullscreen');
      document.body.classList.add('is-fullscreen');

      const el = document.documentElement as any;
      if (el.requestFullscreen) {
        el.requestFullscreen().catch(() => {});
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen().catch?.(() => {});
      }
    } else {
      this.isFullscreen = false;
      document.documentElement.classList.remove('is-fullscreen');
      document.body.classList.remove('is-fullscreen');

      const doc = document as any;
      if (doc.exitFullscreen && doc.fullscreenElement) {
        doc.exitFullscreen().catch(() => {});
      } else if (doc.webkitExitFullscreen && doc.webkitFullscreenElement) {
        doc.webkitExitFullscreen().catch?.(() => {});
      }
    }
  }
}

export const gbeStore = new GbeStore();
