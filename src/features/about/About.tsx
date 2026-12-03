import { ContactSection } from '@/features/contact';
import type { Dictionary, Locale } from '@/i18n';

import { AboutHero } from './components/AboutHero/AboutHero';
import { Founders } from './components/Founders/Founders';
import { Process } from './components/Process/Process';
import { Story } from './components/Story/Story';
import { TeamIntro } from './components/TeamIntro/TeamIntro';
import { Values } from './components/Values/Values';

/**
 * Composición de Nosotras.
 *
 * El orden no es el del frame `TIPO 3` de Figma (hero, proceso, recorrido,
 * equipo, valores): Lucas lo dio vuelta para que las personas vayan primero.
 * Queda hero, equipo, recorrido ("Nosotras" + "El equipo detrás de kora"),
 * proceso y valores. `TeamIntro` viaja pegado al recorrido, que es lo que
 * presenta.
 *
 * Igual que la home, cada sección recibe solo su porción del diccionario.
 */
export function About({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <>
      <AboutHero dict={dict.about.hero} />
      <Founders dict={dict.about.team} />
      <TeamIntro dict={dict.about.intro} />
      <Story dict={dict.about.story} />
      <Process locale={locale} dict={dict.about.process} />
      <Values dict={dict.about.values} />
      <ContactSection dict={dict.contact} />
    </>
  );
}
