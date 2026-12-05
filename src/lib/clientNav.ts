import { t } from '$lib/i18n';

// Navbar links shared by the Spanish client pages.
export function clientNavLinks() {
  return [
    { href: '/es/instituciones', label: t('clients.nav.instituciones') },
    { href: '/es/negocios', label: t('clients.nav.negocios') },
    { href: '#contact', label: t('clients.nav.contacto') }
  ];
}
