<script lang="ts">
  import { tRaw } from '$lib/i18n';
  import { ArrowRight } from '@lucide/svelte';

  const entries = $derived(
    (tRaw('clients.home.entries') as { title: string; desc: string; href: string }[]) ?? []
  );
</script>

<section class="section-padding">
  <ul class="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
    {#each entries as entry (entry.href)}
      <li>
        <a href={entry.href} class="card-border flex h-full flex-col gap-3 rounded-xl p-8 transition-transform duration-300 motion-safe:hover:-translate-y-1">
          <h2 class="flex items-center justify-between gap-3 text-2xl font-semibold">
            {entry.title}
            <ArrowRight size={22} class="shrink-0" aria-hidden="true" />
          </h2>
          <p class="text-trace">{entry.desc}</p>
        </a>
      </li>
    {/each}
  </ul>
</section>
