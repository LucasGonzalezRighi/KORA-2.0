'use client';

import { Container } from '@/components/atoms/Container';
import { Eyebrow } from '@/components/atoms/Eyebrow';
import { Section } from '@/components/atoms/Section';
import { SectionHeading } from '@/components/molecules/SectionHeading';
import { BusinessUnitBlock, SequenceIndex } from '@/components/organisms/BusinessUnitBlock';
import { SECTION_IDS } from '@/constants/routes.app';
import { CONTACT_INFO } from '@/constants/site';
import { BUSINESS_UNIT_IDS } from '@/features/home/data/businessUnits';
import { REVEAL_ITEM_CLASS, useScrollReveal, useStickySequence } from '@/hooks/animations';
import { STEP } from '@/hooks/animations/sequenceParts';
import type { Dictionary } from '@/i18n';

type SolutionsProps = {
  dict: Dictionary['solutions'];
};

/**
 * Cuánto muerde la secuencia del aire que deja el escenario fijo (ver `trim`
 * en `useStickySequence`). Lo aplica el hook, solo con la secuencia corriendo.
 *
 * - Arriba, 90px: el escenario deja ~322px de aire por encima del contenido,
 *   porque el bloque va centrado dentro de una pantalla completa. Ese aire no
 *   es padding y no se puede sacar sin tocar la mecánica del pin, así que la
 *   forma de recortarlo es morderlo desde afuera.
 * - Abajo, 85px: lo mismo por debajo (eran 80; los 5 de más acercan "Tu
 *   próximo paso"). Achicar el escenario lo resolvería, pero es lo que hace
 *   que al terminar el recorrido el contenido se despegue y se vea scrollear
 *   antes de la sección siguiente.
 *
 * Antes eran clases fijas (`-mt-[90px]`, `-mb-[85px]`) y en mobile, donde no
 * hay escenario ni aire que morder, encimaban el índice con el titular y el
 * último botón con "Tu próximo paso".
 */
const SEQUENCE_TRIM = { top: '90px', bottom: '85px' } as const;

/**
 * "Una sola mirada de ingeniería" + las tres unidades de negocio.
 *
 * En desktop las unidades se relevan coreografiadas mientras la sección queda
 * fija, con un índice persistente que marca dónde estás. En mobile quedan
 * apiladas y estáticas.
 */
export function Solutions({ dict }: SolutionsProps) {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const { containerRef, activeIndex } = useStickySequence<HTMLDivElement>({
    trim: SEQUENCE_TRIM,
  });

  const indexItems = BUSINESS_UNIT_IDS.map((id) => ({ id, label: dict.units[id].tab }));

  /*
    `lg:pb-0`: en desktop la sección cierra sin padding. Entre el último paso
    y "Tu próximo paso" se sumaban tres cosas: el aire del escenario fijo, el
    padding de esta sección y el de la que sigue. Los dos paddings están en
    cero y el aire lo recorta `SEQUENCE_TRIM`.

    En mobile no hay escenario: el último botón es el final real de la
    sección, así que conserva su padding (y "Tu próximo paso" no tiene el
    suyo arriba).
  */
  return (
    <Section id={SECTION_IDS.soluciones} glow="left" className="lg:pb-0">
      <Container>
        {/* 117px entre "Nuestras soluciones" y "TRES UNIDADES DE NEGOCIO" en el diseño. */}
        <div ref={headerRef} className="flex flex-col gap-16 lg:gap-[7.3125rem]">
          <Eyebrow className={REVEAL_ITEM_CLASS}>{dict.eyebrow}</Eyebrow>

          <SectionHeading
            overline={dict.overline}
            title={dict.title}
            titleHighlight={dict.titleHighlight}
            align="center"
          />
        </div>
      </Container>

      {/*
        Sin clases de superposición acá a propósito: por defecto los pasos van
        apilados en flujo normal, que es el estado legible. El layout de
        secuencia —alto del recorrido, `sticky`, pasos absolutos— lo aplica
        `useStickySequence` solo cuando la animación efectivamente corre. Si no
        corre, la sección se lee igual en vez de quedar los tres encimados.
      */}
      {/*
        `mt-12`: el aire entre el titular y las unidades cuando van apiladas.
        Con la secuencia corriendo, el hook lo reemplaza por el margen negativo
        de `SEQUENCE_TRIM`.
      */}
      <div ref={containerRef} {...{ [STEP.track]: '' }} className="relative mt-12">
        <div {...{ [STEP.stage]: '' }}>
          <Container>
            {/*
              En desktop, índice + unidad van centrados en la página. Con la
              unidad en `1fr` el bloque quedaba recostado a la izquierda (~94px
              a 1520 de ancho): la columna de bullets reservaba más ancho del
              que usa el texto. Los 51rem son los de la unidad: 24 + 5 + 22.

              El espacio entre el índice y la unidad crece hasta llenar el
              contenedor (`100% - 65rem`, con 65 = 14 + 51; nunca menos de
              4rem). Con la grilla centrada y el espacio fijo, el título y la
              bajada quedaban ~70px a la izquierda del centro de la página,
              porque los bullets ocupan más que el índice; Lucas los pidió "un
              poquito más centrados". Así quedan a ~14px del centro, y el
              índice a plomo con el borde del resto de las secciones.
            */}
            <div className="grid gap-12 lg:grid-cols-[minmax(0,14rem)_minmax(0,51rem)] lg:justify-center lg:gap-x-[max(4rem,100%_-_65rem)]">
              <SequenceIndex items={indexItems} activeIndex={activeIndex} />

              {/*
                Separación entre las tres unidades cuando van apiladas.

                Es la que se ve en mobile y también en desktop cada vez que la
                secuencia no llega a aplicarse: ahí los tres bloques quedan uno
                debajo del otro en flujo normal. Con `gap-24` (96px) se leían
                como tres secciones sueltas de la página en vez de como tres
                caras de lo mismo, que es como están en Figma.

                No afecta a la secuencia con scroll: cuando esa corre, el hook
                pasa los bloques a `position: absolute` y el `gap` deja de tener
                efecto.
              */}
              <div className="flex flex-col gap-12">
                {/*
                  Los tres CTA ("Quiero optimizar", "Obtener mi diagnóstico",
                  "Potenciar mi negocio") llevan al WhatsApp de Kora, como
                  definió Luciana. Cambia solo el texto de cada unidad.
                */}
                {BUSINESS_UNIT_IDS.map((id) => (
                  <div key={id} {...{ [STEP.root]: '' }}>
                    <BusinessUnitBlock
                      label={dict.units[id].tab}
                      title={dict.units[id].title}
                      description={dict.units[id].description}
                      bullets={dict.units[id].bullets}
                      href={CONTACT_INFO.whatsappUrl}
                      ctaLabel={dict.units[id].cta}
                      external
                    />
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </div>
    </Section>
  );
}
