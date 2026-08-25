<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import { initInputDetection } from '$lib/utils/input';

  let { children } = $props();

  onMount(() => {
    if (browser) {
      const cleanup = initInputDetection();
      return cleanup;
    }
  });
</script>

<div class="app-shell">
  {@render children()}
</div>

<style>
  .app-shell {
    display: flex;
    height: 100dvh;
    width: 100vw;
    overflow: hidden;
    position: relative;
  }
</style>
