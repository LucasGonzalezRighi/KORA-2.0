/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  /*
    Sin `experimental.viewTransition` a propósito. Esa flag hace que Next
    mande a producción el canal *experimental* de React en vez del estable, y
    el sitio no usa `<ViewTransition>` en ningún lado: pagaba la inestabilidad
    sin recibir nada. La transición de idioma es toda de GSAP
    (`src/features/locale-transition/`).
  */
};

export default nextConfig;
