<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { gbeStore } from '$lib/stores/gbe.svelte';

  let currentSlide = $state(0);
  let slideInterval: any = null;

  const slides = [
    {
      badge: 'NATIONAL HEADQUARTERS — ABERDEEN',
      title: 'Powering Britain’s Clean Energy Future',
      subtitle: 'Great British Energy is the publicly owned clean energy company driving the UK’s transition to energy security and lower bills.',
      highlightVal: '100%',
      highlightLabel: 'Clean Power by 2030',
      accentColor: '#00d26a'
    },
    {
      badge: 'PUBLIC-PRIVATE CAPITAL MOBILISATION',
      title: 'Mobilising £25B+ Clean Energy Capital',
      subtitle: 'Crowding in institutional and private investment to co-fund floating offshore wind, gigawatt hydrogen, and grid modernization.',
      highlightVal: '3 : 1',
      highlightLabel: 'Private Co-Investment Multiplier',
      accentColor: '#38bdf8'
    },
    {
      badge: 'REGIONAL WORKFORCE & SKILLS',
      title: '100,000 High-Quality Clean Energy Jobs',
      subtitle: 'Harnessing North Sea offshore engineering expertise to anchor enduring industrial supply chains across the UK.',
      highlightVal: '100,000',
      highlightLabel: 'Transition Jobs Supported',
      accentColor: '#fbbf24'
    },
    {
      badge: 'PUBLIC ESTATE IMPACT',
      title: 'Solar on 1,000+ Schools & Hospitals',
      subtitle: 'Protecting public services from volatile energy bills with on-site solar PV and battery storage across NHS trusts and schools.',
      highlightVal: '£35M+',
      highlightLabel: 'Annual Public Bill Savings',
      accentColor: '#a78bfa'
    }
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

<div class="attract-loop-overlay" onclick={handleTouch} role="button" tabindex="0" onkeydown={handleTouch}>
  <!-- Ambient background glow rings -->
  <div class="ambient-fx">
    <div class="glow-orb orb-1"></div>
    <div class="glow-orb orb-2"></div>
    <div class="energy-waves"></div>
  </div>

  <div class="attract-card">
    <div class="card-header">
      <div class="gbe-emblem">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#00d26a" stroke-width="2" />
          <path d="M12 2L15 9H9L12 2Z" fill="#00d26a" />
          <path d="M22 12L15 15V9L22 12Z" fill="#38bdf8" />
          <path d="M12 22L9 15H15L12 22Z" fill="#00d26a" />
          <path d="M2 12L9 9V15L2 12Z" fill="#38bdf8" />
          <circle cx="12" cy="12" r="3.5" fill="#ffffff" />
        </svg>
      </div>
      <div class="badge">{slides[currentSlide].badge}</div>
    </div>

    <h1 class="slide-title">{slides[currentSlide].title}</h1>
    <p class="slide-subtitle">{slides[currentSlide].subtitle}</p>

    <div class="kpi-banner">
      <div class="kpi-val" style="color: {slides[currentSlide].accentColor}">{slides[currentSlide].highlightVal}</div>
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
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00d26a" stroke-width="2">
          <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/>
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
    background: rgba(5, 12, 24, 0.88);
    backdrop-filter: blur(12px);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    overflow: hidden;
    user-select: none;
    animation: fadeIn 0.4s ease-out;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .ambient-fx {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .glow-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(100px);
    opacity: 0.4;
    animation: float 10s infinite ease-in-out;
  }

  .orb-1 {
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, #00d26a 0%, transparent 70%);
    top: 10%;
    left: 15%;
  }

  .orb-2 {
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, #0284c7 0%, transparent 70%);
    bottom: 10%;
    right: 15%;
    animation-delay: -5s;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0) scale(1); }
    50% { transform: translateY(-30px) scale(1.1); }
  }

  .attract-card {
    position: relative;
    width: 820px;
    max-width: 90vw;
    min-height: 600px;
    margin: 24px;
    padding: 44px 48px;
    background: rgba(13, 27, 49, 0.85);
    border: 1px solid rgba(0, 210, 106, 0.4);
    border-radius: 24px;
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(0, 210, 106, 0.15);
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

  .badge {
    background: rgba(0, 210, 106, 0.15);
    border: 1px solid #00d26a;
    color: #34d399;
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
    background: rgba(15, 23, 42, 0.7);
    border: 1px solid rgba(255, 255, 255, 0.1);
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
    background: #00d26a;
    width: 28px;
    border-radius: 6px;
    box-shadow: 0 0 10px #00d26a;
  }

  .cta-touch {
    display: flex;
    align-items: center;
    gap: 14px;
    background: linear-gradient(135deg, rgba(0, 210, 106, 0.2) 0%, rgba(2, 132, 199, 0.2) 100%);
    border: 1px solid rgba(0, 210, 106, 0.6);
    padding: 14px 28px;
    border-radius: 40px;
    box-shadow: 0 0 20px rgba(0, 210, 106, 0.3);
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
