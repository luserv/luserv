<script lang="ts">
  import { t, getLocale, saveLocale } from '$lib/i18n';
  import { locales } from '$lib/i18n/locales';
  import { navLinks } from '$lib/constants';
  import { Languages } from '@lucide/svelte';
  import TraceMark from '$lib/components/TraceMark.svelte';
  import ThemeSwitch from '$lib/components/ThemeSwitch.svelte';

  let { links, home = '#hero' }: { links?: { href: string; label: string }[]; home?: string } = $props();

  let scrollY = $state(0);
  const scrolled = $derived(scrollY > 10);

  const navKeys: Record<string, string> = {
    Work: 'work',
    Experience: 'experience',
    Skills: 'skills'
  };

  const items = $derived(
    links ?? navLinks.map(({ link, name }) => ({ href: link, label: t(`navbar.${navKeys[name] ?? name.toLowerCase()}`) }))
  );
</script>

<svelte:window bind:scrollY />

<header class="navbar {scrolled ? 'scrolled' : 'not-scrolled'}">
  <div class="inner">
    <a href={home} class="logo" aria-label="trace, by Vidal">
      <TraceMark />
      <span>trace<span class="dot">.</span></span>
    </a>

    <nav class="primary" aria-label="Primary">
      <ul>
        {#each items as { href, label } (href)}
          <li class="group">
            <a {href}>
              <span>{label}</span>
              <span class="underline"></span>
            </a>
          </li>
        {/each}
      </ul>
    </nav>

    <div class="controls">
      <ThemeSwitch />
      <div class="lang-switch" role="group" aria-label="Language">
        <Languages size={18} class="lang-icon" aria-hidden="true" />
        <div class="lang-track">
          <span class="lang-pill {getLocale() === 'es-ES' ? 'is-right' : ''}" aria-hidden="true"></span>
          {#each locales as { code, label } (code)}
            <a
              href="/{code.slice(0, 2)}"
              hreflang={code.slice(0, 2)}
              data-sveltekit-reload
              class="lang-option {getLocale() === code ? 'is-active' : ''}"
              aria-current={getLocale() === code ? 'true' : undefined}
              onclick={() => saveLocale(code)}
            >
              {label}
            </a>
          {/each}
        </div>
      </div>
    </div>
  </div>
</header>
