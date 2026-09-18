<script lang="ts">
  import { browser } from '$app/environment';
  import { base } from '$app/paths';
  import { toDataURL } from 'qrcode';
  import { getVideoThumbnail, resolveVideoUrl } from '$lib/utils/gbeData';

  interface Props {
    isOpen: boolean;
    mediaUrl: string;
    mediaType?: 'video' | 'image';
    title?: string;
    location?: string;
    category?: string;
    description?: string;
    speaker?: string;
    linkedinUrl?: string;
    onClose: () => void;
  }

  let {
    isOpen,
    mediaUrl,
    mediaType = 'video',
    title = '',
    location = '',
    category = '',
    description = '',
    speaker = '',
    linkedinUrl = '',
    onClose,
  }: Props = $props();

  let videoRef: HTMLVideoElement | undefined = $state();
  let qrCodeDataUrl = $state<string>('');
  let loadError = $state<string | null>(null);
  let hasFallenBack = $state<boolean>(false);

  $effect(() => {
    if (mediaUrl) {
      hasFallenBack = false;
    }
  });

  const resolvedMediaUrl = $derived.by(() => {
    if (!mediaUrl) return '';
    if (mediaType === 'video') {
      if (hasFallenBack) {
        const clean = mediaUrl.startsWith('/') ? mediaUrl : `/${mediaUrl}`;
        return `${base}${clean}`;
      }
      return resolveVideoUrl(mediaUrl);
    }
    if (
      mediaUrl.startsWith('http://') ||
      mediaUrl.startsWith('https://') ||
      mediaUrl.startsWith('data:') ||
      mediaUrl.startsWith('blob:')
    ) {
      return mediaUrl;
    }
    const clean = mediaUrl.startsWith('/') ? mediaUrl : `/${mediaUrl}`;
    return `${base}${clean}`;
  });

  $effect(() => {
    if (browser && linkedinUrl && linkedinUrl.trim() !== '') {
      toDataURL(linkedinUrl.trim(), {
        width: 176,
        margin: 1,
        color: {
          dark: '#002855',
          light: '#ffffff',
        },
      })
        .then((url) => {
          qrCodeDataUrl = url;
        })
        .catch((err) => {
          console.error('Failed to generate QR code:', err);
          qrCodeDataUrl = '';
        });
    } else {
      qrCodeDataUrl = '';
    }
  });

  function handleKeydown(e: KeyboardEvent) {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === ' ' && videoRef && document.activeElement !== videoRef) {
      // Space toggles play/pause if not focused on another control
      e.preventDefault();
      if (videoRef.paused) {
        videoRef.play().catch(() => {});
      } else {
        videoRef.pause();
      }
    }
  }

  $effect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeydown);
      return () => {
        document.removeEventListener('keydown', handleKeydown);
      };
    }
  });

  // Whenever modal opens or video URL changes, ensure media element reloads and attempts playback
  $effect(() => {
    if (isOpen && videoRef && resolvedMediaUrl && mediaType === 'video') {
      loadError = null;
      videoRef.load();
      const playPromise = videoRef.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn('Autoplay prevented by browser (user can click play):', err);
        });
      }
    }
  });

  // When modal closes, pause video
  $effect(() => {
    if (!isOpen && videoRef) {
      videoRef.pause();
    }
  });
</script>

{#if isOpen}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <div class="modal-backdrop" onclick={onClose} role="presentation">
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div
      class="modal-window"
      onclick={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Media Viewer'}
      tabindex="-1"
    >
      <!-- Header bar -->
      <header class="modal-header">
        <div class="header-badges">
          {#if location}
            <span class="badge badge-location">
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
              {location}
            </span>
          {/if}
          {#if category}
            <span class="badge badge-category">{category}</span>
          {/if}
        </div>

        <button class="close-btn" onclick={onClose} aria-label="Close media viewer">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </header>

      <!-- Media viewport -->
      <div class="media-container">
        {#if mediaType === 'video'}
          <!-- svelte-ignore a11y_media_has_caption -->
          <video
            bind:this={videoRef}
            src={resolvedMediaUrl}
            poster={getVideoThumbnail(resolvedMediaUrl)}
            controls
            playsinline
            preload="auto"
            class="media-player"
            onerror={() => {
              if (resolvedMediaUrl.includes('/media/videos/web/') && !hasFallenBack) {
                console.warn('Web video not found, falling back to original video file...');
                hasFallenBack = true;
                return;
              }
              const err = videoRef?.error;
              console.error('Video error on URL:', resolvedMediaUrl, err);
              loadError = err
                ? `Playback error (code ${err.code}): Failed to load video`
                : 'Failed to load video stream';
            }}
          >
            <source src={resolvedMediaUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {#if loadError}
            <div class="media-error-overlay">
              <p>{loadError}</p>
              <button
                class="retry-btn"
                onclick={() => {
                  loadError = null;
                  if (videoRef) {
                    videoRef.load();
                    videoRef.play().catch(() => {});
                  }
                }}
              >
                Retry Playback
              </button>
            </div>
          {/if}
        {:else}
          <img src={resolvedMediaUrl} alt={title || 'GBE showcase photograph'} class="media-image" />
        {/if}
      </div>

      <!-- Information footer -->
      <footer class="modal-footer">
        <div class="footer-info">
          {#if title}
            <h3 class="item-title">{title}</h3>
          {/if}
          {#if speaker}
            <div class="speaker-tag">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>{speaker}</span>
            </div>
          {/if}
          {#if description}
            <p class="item-description">{description}</p>
          {/if}
        </div>

        {#if qrCodeDataUrl}
          <div class="qr-container">
            <div class="qr-card">
              <img
                src={qrCodeDataUrl}
                alt="QR Code for LinkedIn update"
                class="qr-image"
                width="84"
                height="84"
              />
              <div class="qr-label-group">
                <div class="qr-badge">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.88a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z"
                    />
                  </svg>
                  <span>LinkedIn</span>
                </div>
                <div class="qr-scan-title">Scan on Mobile</div>
                <span class="qr-hint">Scan with camera to view official update</span>
              </div>
            </div>
          </div>
        {/if}
      </footer>
    </div>
  </div>
{/if}

<style>
  .modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(5, 11, 20, 0.88);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
    animation: fadeIn 0.2s ease-out;
  }

  .modal-window {
    background: #041026;
    border: 1px solid rgba(80, 176, 191, 0.2);
    border-radius: 16px;
    width: 100%;
    max-width: 960px;
    max-height: 92vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    box-shadow:
      0 24px 64px rgba(0, 0, 0, 0.8),
      0 0 0 1px rgba(76, 164, 93, 0.25);
    animation: zoomIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.85rem 1.25rem;
    background: #081d3d;
    border-bottom: 1px solid rgba(80, 176, 191, 0.2);
  }

  .header-badges {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    font-size: 0.75rem;
    font-weight: 600;
    padding: 0.25rem 0.65rem;
    border-radius: 9999px;
    letter-spacing: 0.02em;
    text-transform: uppercase;
  }

  .badge-location {
    background: rgba(76, 164, 93, 0.15);
    color: #4ca45d;
    border: 1px solid rgba(76, 164, 93, 0.4);
  }

  .badge-category {
    background: rgba(80, 176, 191, 0.15);
    color: #50b0bf;
    border: 1px solid rgba(80, 176, 191, 0.35);
  }

  .close-btn {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    color: #94a3b8;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
    transition: all 0.15s ease;
  }

  .close-btn:hover {
    background: rgba(239, 68, 68, 0.2);
    color: #ef4444;
    border-color: rgba(239, 68, 68, 0.4);
    transform: scale(1.05);
  }

  .media-container {
    position: relative;
    background: #000;
    display: flex;
    align-items: center;
    justify-content: center;
    max-height: 60vh;
    min-height: 280px;
    overflow: hidden;
  }

  .media-player {
    width: 100%;
    max-height: 60vh;
    background: #000;
    outline: none;
  }


  .media-error-overlay {
    position: absolute;
    inset: 0;
    background: rgba(4, 16, 38, 0.9);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 20px;
    color: #f87171;
    font-size: 0.9rem;
    font-weight: 600;
    text-align: center;
  }

  .retry-btn {
    background: #4ca45d;
    color: #ffffff;
    border: none;
    padding: 8px 18px;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 700;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  .retry-btn:hover {
    background: #3d8a4d;
  }

  .media-image {
    max-width: 100%;
    max-height: 60vh;
    object-fit: contain;
  }

  .modal-footer {
    padding: 1.15rem 1.4rem;
    background: #081d3d;
    border-top: 1px solid rgba(80, 176, 191, 0.2);
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1.5rem;
    overflow-y: auto;
  }

  .footer-info {
    flex: 1;
    min-width: 0;
  }

  .item-title {
    font-size: 1.15rem;
    font-weight: 700;
    color: #f8fafc;
    margin-bottom: 0.35rem;
    line-height: 1.35;
  }

  .speaker-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.8rem;
    color: #4ca45d;
    font-weight: 600;
    margin-bottom: 0.45rem;
  }

  .item-description {
    font-size: 0.88rem;
    color: #94a3b8;
    line-height: 1.5;
    margin: 0;
  }

  .qr-container {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }

  .qr-card {
    display: flex;
    align-items: center;
    gap: 12px;
    background: rgba(4, 16, 38, 0.95);
    border: 1px solid rgba(80, 176, 191, 0.28);
    border-radius: 12px;
    padding: 8px 14px 8px 8px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
  }

  .qr-image {
    width: 80px;
    height: 80px;
    border-radius: 6px;
    background: #ffffff;
    padding: 3px;
    box-sizing: border-box;
    display: block;
    flex-shrink: 0;
  }

  .qr-label-group {
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-width: 140px;
  }

  .qr-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: #50b0bf;
    font-size: 0.72rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .qr-scan-title {
    font-size: 0.85rem;
    font-weight: 700;
    color: #ffffff;
  }

  .qr-hint {
    font-size: 0.72rem;
    color: #94a3b8;
    line-height: 1.35;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes zoomIn {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @media (max-width: 768px) {
    .modal-backdrop {
      padding: 0.75rem;
    }
    .modal-footer {
      flex-direction: column;
      align-items: stretch;
      gap: 1rem;
    }
    .qr-container {
      justify-content: center;
    }
    .qr-card {
      width: 100%;
      justify-content: center;
    }
  }
</style>
