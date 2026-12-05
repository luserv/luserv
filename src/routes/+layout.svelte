<script lang="ts">
  import { initLocale } from '$lib/i18n';
  import '../styles/globals.css';

  let { data, children } = $props();

  // Runs during SSR too, so the first paint is already in the detected language.
  // svelte-ignore state_referenced_locally
  initLocale(data.locale);
</script>

{@render children()}
