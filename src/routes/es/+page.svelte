<script lang="ts">
  import { t } from '$lib/i18n';
  import Seo from '$components/Seo.svelte';
  import NavBar from '$components/NavBar.svelte';
  import PageIntro from '$sections/PageIntro.svelte';
  import ClientEntries from '$sections/ClientEntries.svelte';
  import ShowcaseSection from '$sections/ShowcaseSection.svelte';
  import Contact from '$sections/Contact.svelte';
  import Footer from '$sections/Footer.svelte';
  import WhatsAppButton from '$components/WhatsAppButton.svelte';
  import { clientNavLinks } from '$lib/clientNav';
</script>

<Seo title={t('LocaleLayout.title')} description={t('LocaleLayout.description')} path="/es" alternates />
<NavBar links={clientNavLinks()} home="/es" />
<PageIntro title={t('clients.home.h1')} intro={t('clients.home.intro')} />
<ClientEntries />
<ShowcaseSection />
<Contact whatsappMessage={t('clients.home.whatsappMessage')} />
<div class="pb-20">
  <Footer />
</div>
<WhatsAppButton message={t('clients.home.whatsappMessage')} variant="floating" />
