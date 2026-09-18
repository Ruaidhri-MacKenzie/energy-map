<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { base } from '$app/paths';
  import { gbeStore } from '$lib/stores/gbe.svelte';
  import { resolveVideoUrl } from '$lib/utils/gbeData';

  let currentSlide = $state(0);
  let slideInterval: any = null;

  const slides = [
    {
      badge: 'NATIONAL HEADQUARTERS - ABERDEEN',
      title: 'Powering Britain’s Clean Energy Future',
      subtitle:
        'Great British Energy is the publicly owned clean energy company driving the UK’s transition to energy security and lower bills.',
      highlightVal: '100%',
      highlightLabel: 'Clean Power by 2030',
      accentColor: '#4ca45d',
    },
    {
      badge: 'PUBLIC-PRIVATE CAPITAL MOBILISATION',
      title: 'Mobilising £25B+ Clean Energy Capital',
      subtitle:
        'Crowding in institutional and private investment to co-fund floating offshore wind, gigawatt hydrogen, and grid modernisation.',
      highlightVal: '3 : 1',
      highlightLabel: 'Private Co-Investment Multiplier',
      accentColor: '#50b0bf',
    },
    {
      badge: 'REGIONAL WORKFORCE & SKILLS',
      title: '100,000 High-Quality Clean Energy Jobs',
      subtitle:
        'Harnessing North Sea offshore engineering expertise to anchor enduring industrial supply chains across the UK.',
      highlightVal: '100,000',
      highlightLabel: 'Transition Jobs Supported',
      accentColor: '#f9c643',
    },
    {
      badge: 'PUBLIC ESTATE IMPACT',
      title: 'Solar on 1,000+ Schools & Hospitals',
      subtitle:
        'Protecting public services from volatile energy bills with on-site solar PV and battery storage across NHS trusts and schools.',
      highlightVal: '£35M+',
      highlightLabel: 'Annual Public Bill Savings',
      accentColor: '#33ddec',
    },
  ];

  onMount(() => {
    slideInterval = setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
    }, 6000);
  });

  onDestroy(() => {
    if (slideInterval) clearInterval(slideInterval);
  });

  function handleTouch() {
    gbeStore.wakeFromAttract();
  }
</script>

<div
  class="attract-loop-overlay"
  onclick={handleTouch}
  role="button"
  tabindex="0"
  onkeydown={handleTouch}
>
  <video
    src={resolveVideoUrl('/media/videos/gbe-1year-anniversary.mp4')}
    autoplay
    loop
    muted
    playsinline
    class="attract-bg-video"
  ></video>
  <div class="video-overlay-tint"></div>
  <!-- Ambient background glow -->
  <div class="ambient-fx"></div>

  <div class="attract-card">
    <div class="card-header">
      <div class="gbe-emblem-pill">
        <img
          src="{base}/brand/gbe-logo-colour.png"
          alt="Great British Energy"
          class="attract-logo-img"
        />
      </div>
      <div class="badge">{slides[currentSlide].badge}</div>
    </div>

    <h1 class="slide-title">{slides[currentSlide].title}</h1>
    <p class="slide-subtitle">{slides[currentSlide].subtitle}</p>

    <div class="kpi-banner">
      <div class="kpi-val" style="color: {slides[currentSlide].accentColor}">
        {slides[currentSlide].highlightVal}
      </div>
      <div class="kpi-lbl">{slides[currentSlide].highlightLabel}</div>
    </div>

    <!-- Slide Indicators -->
    <div class="indicators">
      {#each slides as _, idx}
        <div class="dot" class:active={idx === currentSlide}></div>
      {/each}
    </div>

    <!-- Call to Action -->
    <div class="cta-touch">
      <div class="touch-ripple">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#4ca45d"
          stroke-width="2"
        >
          <path
            d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"
          />
        </svg>
      </div>
      <span class="cta-text">TOUCH ANYWHERE TO EXPLORE GBE HQ SHOWCASE</span>
    </div>
  </div>
</div>

<style>
  .attract-loop-overlay {
    position: absolute;
    inset: 0;
    z-index: 2000;
    background: rgba(5, 12, 24, 0.94);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    overflow: hidden;
    user-select: none;
    animation: fadeIn 0.3s ease-out;
  }

  .attract-bg-video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.35;
    pointer-events: none;
  }

  .video-overlay-tint {
    position: absolute;
    inset: 0;
    background: radial-gradient(
      circle at center,
      rgba(4, 16, 38, 0.6) 0%,
      rgba(4, 16, 38, 0.94) 100%
    );
    pointer-events: none;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .ambient-fx {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
      radial-gradient(circle at 20% 25%, rgba(76, 164, 93, 0.22) 0%, transparent 45%),
      radial-gradient(circle at 80% 75%, rgba(0, 52, 121, 0.35) 0%, transparent 50%),
      radial-gradient(circle at 50% 50%, rgba(80, 176, 191, 0.12) 0%, transparent 60%);
  }

  .attract-card {
    position: relative;
    width: 820px;
    max-width: 90vw;
    min-height: 600px;
    margin: 24px;
    padding: 44px 48px;
    background: rgba(8, 29, 61, 0.9);
    border: 1px solid rgba(76, 164, 93, 0.4);
    border-radius: 24px;
    box-shadow:
      0 25px 60px rgba(0, 0, 0, 0.6),
      0 0 40px rgba(76, 164, 93, 0.15);
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
  }

  .card-header {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 12px;
  }

  .gbe-emblem-pill {
    display: flex;
    align-items: center;
    background: #ffffff;
    padding: 6px 14px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }

  .attract-logo-img {
    height: 32px;
    width: auto;
    display: block;
    object-fit: contain;
  }

  .badge {
    background: rgba(76, 164, 93, 0.15);
    border: 1px solid #4ca45d;
    color: #4ca45d;
    font-size: 0.82rem;
    font-weight: 800;
    padding: 6px 14px;
    border-radius: 20px;
    letter-spacing: 1px;
  }

  .slide-title {
    font-size: 2.1rem;
    font-weight: 800;
    color: #ffffff;
    line-height: 1.25;
    margin: 0 0 12px 0;
    letter-spacing: -0.5px;
    min-height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .slide-subtitle {
    font-size: 1.1rem;
    color: #cbd5e1;
    line-height: 1.6;
    margin: 0 0 24px 0;
    max-width: 680px;
    min-height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .kpi-banner {
    background: rgba(8, 29, 61, 0.85);
    border: 1px solid rgba(80, 176, 191, 0.3);
    padding: 14px 36px;
    border-radius: 16px;
    margin-bottom: 24px;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    min-width: 320px;
    min-height: 98px;
    justify-content: center;
  }

  .kpi-val {
    font-size: 2.8rem;
    font-weight: 900;
    line-height: 1;
    letter-spacing: -1px;
  }

  .kpi-lbl {
    font-size: 0.9rem;
    color: #94a3b8;
    font-weight: 600;
    margin-top: 6px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .indicators {
    display: flex;
    gap: 10px;
    margin-bottom: 32px;
  }

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    transition: all 0.3s ease;
  }

  .dot.active {
    background: #4ca45d;
    width: 28px;
    border-radius: 6px;
    box-shadow: 0 0 10px #4ca45d;
  }

  .cta-touch {
    display: flex;
    align-items: center;
    gap: 14px;
    background: linear-gradient(135deg, rgba(0, 52, 121, 0.4) 0%, rgba(76, 164, 93, 0.2) 100%);
    border: 1px solid rgba(76, 164, 93, 0.6);
    padding: 14px 28px;
    border-radius: 40px;
    box-shadow: 0 0 20px rgba(76, 164, 93, 0.35);
  }

  .cta-text {
    font-size: 0.95rem;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: 1px;
  }

  @media (max-width: 768px) {
    .attract-card {
      padding: 24px;
    }
    .slide-title {
      font-size: 1.5rem;
    }
    .slide-subtitle {
      font-size: 0.95rem;
    }
    .kpi-val {
      font-size: 2rem;
    }
    .cta-text {
      font-size: 0.8rem;
    }
  }
</style>
