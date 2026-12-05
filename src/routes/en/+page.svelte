<script lang="ts">
  import { t } from '$lib/i18n';
  import Seo from '$components/Seo.svelte';
  import Portfolio from '$lib/Portfolio.svelte';
</script>

<Seo title={t('LocaleLayout.title')} description={t('LocaleLayout.description')} path="/en" alternates />
<Portfolio />
