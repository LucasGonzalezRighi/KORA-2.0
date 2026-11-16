import type { Dictionary, Locale } from '@/i18n';

import { ROUTES_APP, homeAnchor } from './routes.app';

export type NavChild = {
  readonly label: string;
  readonly href: string;
};

export type NavItem = {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly children?: readonly NavChild[];
};

/**
 * Arma el menú del nav para un idioma.
 *
 * Es una función y no una constante porque tanto las etiquetas como los hrefs
 * dependen del idioma activo. Las anclas van con la ruta de la home delante
 * para que el menú funcione también desde las páginas interiores.
 *
 * "Soluciones" va sin submenú, como link directo a su sección de la home. El
 * desplegable con las tres unidades llevaba a `/soluciones/*`, que todavía no
 * existen. El nav sigue sabiendo dibujar submenús (`children`): si esas
 * páginas aparecen, alcanza con volver a darle `children` a este ítem.
 *
 * Sin "Nuestro método": Luciana pidió dejar solo "Nosotras" en ese lugar. La
 * sección del método sigue en la home (`#metodo`), solo que sin link en el nav.
 */
export function buildNavItems(locale: Locale, dict: Dictionary): readonly NavItem[] {
  return [
    { id: 'home', label: dict.nav.home, href: ROUTES_APP.home(locale) },
    { id: 'solutions', label: dict.nav.solutions, href: homeAnchor(locale, 'soluciones') },
    { id: 'about', label: dict.nav.about, href: ROUTES_APP.nosotras(locale) },
    { id: 'blog', label: dict.nav.blog, href: ROUTES_APP.blog(locale) },
    { id: 'contact', label: dict.nav.contact, href: homeAnchor(locale, 'contacto') },
  ];
}
