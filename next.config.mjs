/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    /*
      Calidades que acepta `next/image`. 90 es para la laptop del hero, que
      tiene texto chico en la pantalla; el resto usa el 75 por defecto.
    */
    qualities: [75, 90],
    /* Las portadas que se suben desde el panel viven en Vercel Blob. */
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
  },
  /*
    Sin `experimental.viewTransition` a propósito. Esa flag hace que Next
    mande a producción el canal *experimental* de React en vez del estable, y
    el sitio no usa `<ViewTransition>` en ningún lado: pagaba la inestabilidad
    sin recibir nada. La transición de idioma es toda de GSAP
    (`src/features/locale-transition/`).
  */
};

export default nextConfig;
