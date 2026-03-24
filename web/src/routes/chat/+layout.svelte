<script>
  import { disableScrollHandling } from "$app/navigation";
  import { onMount } from "svelte";

  onMount(() => {
    disableScrollHandling();
  });
</script>

<div id="page" class="page-wrapper">
  <div class="viewport-container flex h-[calc(100vh-8rem)]">
    <slot />
  </div>
</div>

<style>
  /* Container that enforces viewport bounds */
  .viewport-container {
    width: 100vw;  /* Full viewport width */
    overflow: hidden; /* Prevent scrolling */
    position: fixed; /* Fix position to viewport */
    left: 0;
  }

  .viewport-container > :global(*) {
    flex: 1 1 auto;
    min-height: 0;
    min-width: 0;
  }

  /* Ensure the wrapper doesn't introduce scrolling */
  .page-wrapper :global(#page) {
    display: block;
    flex: none;
    overflow: hidden;
  }

  :global(#page-content) {
    flex: none;
    overflow: hidden;
  }
</style>
