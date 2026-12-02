type PreviewBannerProps = {
  label: string;
  exitLabel: string;
  /** Route Handler que apaga la vista previa y vuelve al panel. */
  exitHref: string;
};

/**
 * Franja fija al pie de una nota abierta en vista previa desde el panel, para
 * que no se confunda el borrador con lo publicado. Va abajo para no tapar el
 * nav, que es fijo arriba.
 *
 * El link es un `<a>` y no un `<Link>`: apunta a un Route Handler que
 * redirige, no a una página que se pueda precargar.
 */
export function PreviewBanner({ label, exitLabel, exitHref }: PreviewBannerProps) {
  return (
    <div
      role="status"
      className="fixed inset-x-0 bottom-0 z-[70] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 bg-heading px-4 py-3 text-sm text-on-inverse"
    >
      <span>{label}</span>
      <a href={exitHref} className="font-medium underline underline-offset-4">
        {exitLabel}
      </a>
    </div>
  );
}
