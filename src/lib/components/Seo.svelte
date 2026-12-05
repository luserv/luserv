<script lang="ts">
  import { SITE_URL } from '$constants';

  let {
    title,
    description,
    path,
    alternates = false
  }: { title: string; description: string; path: string; alternates?: boolean } = $props();

  const url = $derived(`${SITE_URL}${path}`);
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  {#if alternates}
    <link rel="alternate" hreflang="es" href="{SITE_URL}/es" />
    <link rel="alternate" hreflang="en" href="{SITE_URL}/en" />
    <link rel="alternate" hreflang="x-default" href="{SITE_URL}/" />
  {/if}
  <meta property="og:url" content={url} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
</svelte:head>
