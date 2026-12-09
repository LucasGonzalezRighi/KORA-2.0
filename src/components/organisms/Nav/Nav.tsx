'use client';

import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { Logo } from '@/components/atoms/Logo';
import { buildNavItems } from '@/constants/navigation';
import type { Dictionary, Locale } from '@/i18n';

import { LocaleSwitcher } from './LocaleSwitcher';
import { MobileMenu } from './MobileMenu';
import { NavDropdown } from './NavDropdown';
import { NavLink } from './NavLink';
import { useNav } from './useNav';
import { cn } from '@/utils/cn';

type NavProps = {
  locale: Locale;
  dict: Dictionary;
};

/**
 * Nav fijo montado sobre la tarjeta del hero. Arranca transparente (la imagen
 * del hero es clara) y pasa a fondo sólido apenas se scrollea.
 *
 * Es un orquestador: la lógica vive en `useNav` y cada pieza (dropdown,
 * selector de idioma, menú mobile) es su propio componente.
 */
export function Nav({ locale, dict }: NavProps) {
  const {
    isScrolled,
    isMobileOpen,
    isSubmenuOpen,
    isLocaleOpen,
    toggleSubmenu,
    toggleLocale,
    toggleMobile,
    closeAll,
  } = useNav();

  const pathname = usePathname();
  const items = buildNavItems(locale, dict);

  /**
   * El nav se "pega" al borde cuando se scrollea, y también cuando se abre el
   * menú mobile: si no, el panel desplegado quedaría colgando a 24px del borde.
   */
  const isPinned = isScrolled || isMobileOpen;

  const localeHrefFor = (target: Locale) => {
    const segments = pathname.split('/');
    segments[1] = target;
    return segments.join('/') || `/${target}`;
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter,padding-top] duration-300 ease-out',
        /*
          En reposo el nav va arriba de todo, transparente sobre el hero. Al
          scrollear sube al borde y se vuelve **vidrio**: el
          efecto lo hace el `backdrop-filter` (desenfoque + saturación), no el
          relleno. Por eso el fondo va a 55% y no a 85% — con más opacidad se
          pierde el vidrio y vuelve a ser una barra blanca. El `saturate` es lo
          que evita que lo que pasa por detrás se vea lavado.
        */
        isPinned
          ? 'border-b border-glass bg-glass pt-0 shadow-nav backdrop-blur-2xl backdrop-saturate-150'
          : 'border-b border-transparent bg-transparent pt-nav-rest',
      )}
    >
      {/*
        `px-gutter` + `px-card-gutter`: la geometría de la tarjeta del hero de
        `TIPO 5`. Con el hero a pantalla completa ya no hay tarjeta con la que
        alinear, pero el logo queda a la misma distancia del borde que tenía.

        En desktop es una grilla de tres columnas (`1fr auto 1fr`): los links
        van en la del medio, centrados en la página, y el selector de idioma en
        la de la derecha. Ver el comentario del selector.
      */}
      <div className="px-gutter">
        <div
          className={cn(
            'mx-auto flex w-full max-w-wide items-center justify-between gap-8 px-card-gutter transition-[height] duration-300 ease-out lg:grid lg:grid-cols-[1fr_auto_1fr] lg:justify-items-start',
            isPinned ? 'h-nav-bar-pinned' : 'h-nav-bar-rest',
          )}
        >
          <Logo locale={locale} />

          {/* 16px entre links hasta xl: con 24 la fila no entra a 1024px una vez que los links no se parten. */}
          <nav
            aria-label={dict.nav.mainNavigation}
            className="hidden items-center gap-4 lg:flex xl:gap-6"
          >
            {items.map((item) =>
              item.children ? (
                <NavDropdown
                  key={item.id}
                  label={item.label}
                  items={item.children}
                  isOpen={isSubmenuOpen(item.id)}
                  onToggle={() => toggleSubmenu(item.id)}
                  onSelect={closeAll}
                />
              ) : (
                <NavLink key={item.id} href={item.href} label={item.label} />
              ),
            )}
          </nav>

          {/*
            `lg:mr-[30%]`: Lucas quiso el "ES" más cerca del menú. Pegado al
            borde quedaba a la misma distancia de "Contacto" que el logo de
            "Inicio" (312px a 1440); corrido un 30% de su columna queda a ~210.
            Es un porcentaje y no px para que se acerque igual en cualquier
            ancho sin pisar los links.
          */}
          <div className="flex items-center gap-3 sm:gap-4 lg:mr-[30%] lg:justify-self-end">
            <LocaleSwitcher
              current={locale}
              label={dict.nav.changeLanguage}
              hrefFor={localeHrefFor}
              isOpen={isLocaleOpen}
              onToggle={toggleLocale}
              onSelect={closeAll}
              className="hidden lg:block"
            />

            {/*
              Sin botón de "Agendar consulta" (lo pidió Lucas): la acción
              principal ya está en el hero, en "Tu próximo paso" y en el botón
              fijo de WhatsApp.
            */}
            <button
              type="button"
              onClick={toggleMobile}
              aria-expanded={isMobileOpen}
              aria-controls="menu-mobile"
              aria-label={isMobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
              className="inline-flex size-11 items-center justify-center rounded-pill border border-ink text-heading lg:hidden"
            >
              {isMobileOpen ? (
                <X aria-hidden className="size-5" />
              ) : (
                <Menu aria-hidden className="size-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMobileOpen ? (
        <MobileMenu
          items={items}
          languageLabel={dict.nav.changeLanguage}
          locale={locale}
          localeHrefFor={localeHrefFor}
          onNavigate={closeAll}
        />
      ) : null}
    </header>
  );
}
