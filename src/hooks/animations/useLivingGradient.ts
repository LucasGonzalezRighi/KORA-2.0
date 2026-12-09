'use client';

import { useEffect, useRef } from 'react';

import { tokens } from '@/design-system';

import { gsap, motionIsReduced } from './gsap';
import { LIVING_GRADIENT_FRAGMENT, LIVING_GRADIENT_VERTEX } from './livingGradientShader';

/** Los colores del fondo, en hex. Ver `heroGradient` en los tokens. */
export type LivingGradientPalette = {
  readonly base: string;
  readonly peach: string;
  readonly glow: string;
  readonly orange: string;
  readonly ember: string;
  /** El tono más oscuro del metal: el cobre de los valles. */
  readonly deep: string;
  readonly steel: string;
};

/** Atributo que se prende cuando el canvas ya dibujó: el CSS lo muestra recién ahí. */
export const LIVING_GRADIENT_READY = 'data-ready';

const PALETTE_UNIFORMS: Record<keyof LivingGradientPalette, string> = {
  base: 'uBase',
  peach: 'uPeach',
  glow: 'uGlow',
  orange: 'uOrange',
  ember: 'uEmber',
  deep: 'uDeep',
  steel: 'uSteel',
};

function hexToRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.replace('#', ''), 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

function createProgram(gl: WebGLRenderingContext) {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, LIVING_GRADIENT_VERTEX);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, LIVING_GRADIENT_FRAGMENT);
  if (!vertex || !fragment) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * Fondo animado del hero en un `<canvas>` con WebGL: manchas de la paleta de
 * Kora que se mueven lento (ver `livingGradientShader.ts`).
 *
 * Qué lo hace liviano:
 * - Se dibuja a la mitad de la resolución (`renderScale`) y a 30 cuadros
 *   (`fps`): el degradé es tan suave que agrandado no se nota.
 * - Se pausa fuera de pantalla (IntersectionObserver) y con la pestaña oculta
 *   (el ticker de GSAP corre sobre `requestAnimationFrame`).
 * - Con movimiento reducido dibuja un solo cuadro, quieto.
 *
 * Si el navegador no tiene WebGL o el shader no compila, el canvas nunca se
 * marca como listo y queda invisible: se ve el respaldo en CSS de abajo.
 *
 * `palette` tiene que ser una referencia estable (los tokens).
 */
export function useLivingGradient<T extends HTMLCanvasElement = HTMLCanvasElement>(
  palette: LivingGradientPalette,
) {
  const canvasRef = useRef<T>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const program = createProgram(gl);
    if (!program) return;
    gl.useProgram(program);

    // Un triángulo que tapa toda la pantalla: más barato que dos.
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const { speed, fieldScale, renderScale, maxPixelRatio, fps } = tokens.motion.livingGradient;
    (Object.keys(PALETTE_UNIFORMS) as (keyof LivingGradientPalette)[]).forEach((key) => {
      gl.uniform3fv(gl.getUniformLocation(program, PALETTE_UNIFORMS[key]), hexToRgb(palette[key]));
    });
    gl.uniform1f(gl.getUniformLocation(program, 'uScale'), fieldScale);
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uResolution = gl.getUniformLocation(program, 'uResolution');

    let time = 0;
    let pending = 0;
    let visible = true;
    const frameSeconds = 1 / fps;

    const draw = () => {
      gl.uniform1f(uTime, time);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.setAttribute(LIVING_GRADIENT_READY, '');
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, maxPixelRatio) * renderScale;
      const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      if (canvas.width === width && canvas.height === height) return;
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };

    const tick = (_time: number, deltaMs: number) => {
      if (!visible) return;
      pending += deltaMs / 1000;
      if (pending < frameSeconds) return;
      time += pending * speed;
      pending = 0;
      draw();
    };

    resize();
    draw();

    const animates = !motionIsReduced();
    if (animates) gsap.ticker.add(tick);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });
    resizeObserver.observe(canvas);

    const visibility = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
    });
    visibility.observe(canvas);

    // Si el navegador le quita el contexto (pasa en celulares con poca memoria), se queda el respaldo.
    const onContextLost = (event: Event) => {
      event.preventDefault();
      gsap.ticker.remove(tick);
      canvas.removeAttribute(LIVING_GRADIENT_READY);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    return () => {
      gsap.ticker.remove(tick);
      resizeObserver.disconnect();
      visibility.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [palette]);

  return canvasRef;
}
