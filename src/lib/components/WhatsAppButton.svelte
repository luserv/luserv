<script lang="ts">
  import { siWhatsapp } from 'simple-icons';
  import { whatsappUrl } from '$lib/whatsapp';
  import { t } from '$lib/i18n';

  let { message, variant }: { message: string; variant: 'floating' | 'inline' } = $props();

  function track() {
    const w = window as unknown as { dataLayer?: unknown[] };
    w.dataLayer?.push({ event: 'whatsapp_click', page_path: location.pathname });
  }
</script>

<a
  class="whatsapp {variant}"
  href={whatsappUrl(message)}
  target="_blank"
  rel="noopener noreferrer"
  aria-label={t('clients.whatsapp.label')}
  onclick={track}
>
  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d={siWhatsapp.path} /></svg>
  {#if variant === 'inline'}
    <span>{t('clients.whatsapp.label')}</span>
  {/if}
</a>

<style>
  /* Dark ink on WhatsApp green keeps text contrast above 4.5:1 in both themes. */
  .whatsapp {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    min-height: 3rem;
    min-width: 3rem;
    border-radius: 999px;
    background: #25d366;
    color: #0b1f12;
    font-weight: 600;
  }
  .whatsapp:focus-visible {
    outline: 3px solid #25d366;
    outline-offset: 3px;
  }
  .inline {
    padding: 0 1.5rem;
  }
  .floating {
    position: fixed;
    right: 1rem;
    bottom: calc(1rem + env(safe-area-inset-bottom));
    z-index: 90;
    width: 3.5rem;
    height: 3.5rem;
    box-shadow: 0 8px 24px rgb(0 0 0 / 0.35);
  }
</style>
