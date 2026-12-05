<script lang="ts">
  import { t, tRaw } from '$lib/i18n';
  import Seo from '$components/Seo.svelte';
  import NavBar from '$components/NavBar.svelte';
  import PageIntro from '$sections/PageIntro.svelte';
  import Contact from '$sections/Contact.svelte';
  import Footer from '$sections/Footer.svelte';
  import WhatsAppButton from '$components/WhatsAppButton.svelte';
  import { clientNavLinks } from '$lib/clientNav';
  import { ExternalLink } from '@lucide/svelte';

  let { kind }: { kind: 'instituciones' | 'negocios' } = $props();

  type Item = { title: string; desc: string };
  type Proof = { name: string; desc: string; href: string };

  const services = $derived((tRaw(`clients.${kind}.services`) as Item[]) ?? []);
  const proof = $derived((tRaw(`clients.${kind}.proof`) as Proof[]) ?? []);
</script>

<Seo title={t(`clients.${kind}.title`)} description={t(`clients.${kind}.description`)} path="/es/{kind}" />
<NavBar links={clientNavLinks()} home="/es" />
<PageIntro title={t(`clients.${kind}.h1`)} intro={t(`clients.${kind}.intro`)} />

<section class="section-padding">
  <h2 class="text-center text-3xl font-semibold md:text-4xl">{t('clients.servicesTitle')}</h2>
  <ul class="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
    {#each services as service (service.title)}
      <li class="card-border flex flex-col gap-3 rounded-xl p-8">
        <h3 class="text-xl font-semibold">{service.title}</h3>
        <p class="text-trace">{service.desc}</p>
      </li>
    {/each}
  </ul>
</section>

<section class="section-padding">
  <h2 class="text-center text-3xl font-semibold md:text-4xl">{t(`clients.${kind}.proofTitle`)}</h2>
  <ul class="mx-auto mt-10 flex max-w-3xl flex-col gap-6">
    {#each proof as item (item.href)}
      <li class="card-border rounded-xl p-8">
        <h3 class="text-xl font-semibold">
          <a href={item.href} target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
            {item.name}
            <ExternalLink size={18} aria-hidden="true" />
          </a>
        </h3>
        <p class="text-trace mt-2">{item.desc}</p>
      </li>
    {/each}
  </ul>
</section>

<Contact whatsappMessage={t(`clients.${kind}.whatsappMessage`)} />
<div class="pb-20">
  <Footer />
</div>
<WhatsAppButton message={t(`clients.${kind}.whatsappMessage`)} variant="floating" />
