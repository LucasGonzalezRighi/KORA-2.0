import type { ReactNode } from 'react';

import { Eyebrow } from '@/components/atoms/Eyebrow';
import { Overline } from '@/components/atoms/Overline';
import { RevealText } from '@/components/atoms/RevealText';
import { cn } from '@/utils/cn';

/** `lg` = 48px (titulares centrados); `md` = 36px (titular en línea). */
type SectionHeadingSize = 'md' | 'lg';

/**
 * El `leading-*` va acá y no en la clase base a propósito: `tailwind-merge`
 * trata a un `text-{size}` como que pisa cualquier `leading-*` anterior
 * (porque en Tailwind un fontSize puede traer line-height propio). Si el
 * line-height viniera antes del tamaño, se perdería.
 */
const TITLE_SIZES: Record<SectionHeadingSize, string> = {
  md: 'text-fluid-section-sm leading-snug',
  lg: 'text-fluid-section leading-snug',
};

/**
 * `medium` es el peso de casi todos los titulares; `bold` es para los que en el
 * diseño van enteros en peso fuerte ("Kora en 4 pasos"), no solo un tramo.
 */
type SectionHeadingWeight = 'medium' | 'bold';

const TITLE_WEIGHTS: Record<SectionHeadingWeight, string> = {
  medium: 'font-medium',
  bold: 'font-bold',
};

type SectionHeadingProps = {
  /** Etiqueta monoespaciada con cuadradito ámbar. */
  eyebrow?: ReactNode;
  /** Igual que `eyebrow` pero sin el cuadradito (encabezados sueltos del diseño). */
  eyebrowPlain?: ReactNode;
  /** Etiqueta en mayúsculas, usada en las secciones centradas. */
  overline?: ReactNode;
  title: ReactNode;
  /** Tramo del título en peso fuerte — "Una sola mirada de **ingeniería**". */
  titleHighlight?: ReactNode;
  /** Lo que va después del tramo fuerte, en peso normal (el "?" del diseño). */
  titleSuffix?: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  size?: SectionHeadingSize;
  titleWeight?: SectionHeadingWeight;
  /** Ancho máximo del titular en caracteres. Por defecto se ajusta al `align`. */
  titleMaxWidth?: string;
  className?: string;
};

/** Encabezado de sección: eyebrow + título + bajada, con las variantes del diseño. */
export function SectionHeading({
  eyebrow,
  eyebrowPlain,
  overline,
  title,
  titleHighlight,
  titleSuffix,
  description,
  align = 'left',
  size = 'lg',
  titleWeight = 'medium',
  titleMaxWidth,
  className,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col',
        // Con overline el diseño deja 32px hasta el título; con eyebrow, 24.
        overline ? 'gap-8' : 'gap-heading-gap',
        centered ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      {eyebrowPlain ? <Eyebrow withMark={false}>{eyebrowPlain}</Eyebrow> : null}
      {overline ? <Overline>{overline}</Overline> : null}

      {/*
        Con eyebrow marcado ("Blog", "Preguntas frecuentes") el diseño corre el
        titular 40px a la derecha, para que arranque a la altura del texto del
        eyebrow y no de la marca. Y sin balanceo: las cajas del diseño cortan
        "Ideas para modernizar / tu empresa", no en mitades parejas.
      */}
      <RevealText
        as="h2"
        className={cn(
          'font-display tracking-tight text-heading',
          TITLE_WEIGHTS[titleWeight],
          TITLE_SIZES[size],
          titleMaxWidth ?? (centered ? 'max-w-[20ch]' : 'max-w-[24ch]'),
          // Margen y no padding: el ancho máximo tiene que ser el del texto.
          eyebrow && !centered && 'text-wrap md:ml-10',
        )}
      >
        {title}
        {titleHighlight ? <span className="font-bold"> {titleHighlight}</span> : null}
        {titleSuffix}
      </RevealText>

      {description ? (
        <p className="max-w-[60ch] font-display text-md leading-body tracking-tight text-body">
          {description}
        </p>
      ) : null}
    </div>
  );
}
