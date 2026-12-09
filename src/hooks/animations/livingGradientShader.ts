/**
 * Shaders del fondo animado del hero (`useLivingGradient`).
 *
 * El vertex dibuja un triángulo que cubre toda la pantalla. El fragment trata
 * el ruido como el **relieve de un metal líquido**: calcula la normal de la
 * superficie, la ilumina (difusa + especular) y pinta según cuánta luz recibe,
 * con la paleta de Kora como escala de cobre a crema. El ruido simplex se
 * deforma a sí mismo (domain warping), así el relieve se estira y se funde en
 * vez de ondular parejo.
 *
 * Costo: ocho ruidos por píxel (dos de la deformación y dos por cada una de
 * las tres muestras del relieve), a media resolución y a 30 cuadros.
 *
 * El ruido simplex 3D es la implementación clásica de Ian McEwan y Stefan
 * Gustavson (Ashima Arts, licencia MIT), la misma que usan casi todos los
 * fondos de este tipo.
 */

export const LIVING_GRADIENT_VERTEX = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

export const LIVING_GRADIENT_FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 uResolution;
uniform float uTime;
uniform float uScale;
uniform vec3 uBase;
uniform vec3 uPeach;
uniform vec3 uGlow;
uniform vec3 uOrange;
uniform vec3 uEmber;
uniform vec3 uDeep;
uniform vec3 uSteel;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

// El relieve del metal: dos octavas de ruido, una amplia y otra más fina.
float relief(vec2 q, float t) {
  return snoise(vec3(q * 0.8, t)) * 0.72 + snoise(vec3(q * 1.7 + 3.1, t * 1.4 + 7.0)) * 0.28;
}

// La escala de luz del metal: cobre en la sombra, crema en la luz.
vec3 metalRamp(float x) {
  vec3 c = mix(uDeep, uEmber, smoothstep(0.0, 0.22, x));
  c = mix(c, uOrange, smoothstep(0.18, 0.4, x));
  c = mix(c, uGlow, smoothstep(0.36, 0.6, x));
  c = mix(c, uPeach, smoothstep(0.56, 0.78, x));
  return mix(c, uBase, smoothstep(0.74, 0.95, x));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float aspect = uResolution.x / uResolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * uScale;
  float t = uTime;

  // Deformación del espacio: el ruido mueve las coordenadas del ruido, y eso
  // es lo que hace que el metal parezca líquido y no ondas regulares.
  vec2 warp = vec2(snoise(vec3(p * 0.7, t * 0.7)), snoise(vec3(p * 0.7 + 5.2, t * 0.7 + 1.3)));
  vec2 w = p + 0.55 * warp;

  // Normal de la superficie por diferencias finitas: el relieve en el punto y
  // un poco a la derecha y arriba. La deformación se comparte, así cuesta dos
  // ruidos por muestra y no cuatro.
  const float EPS = 0.02;
  const float BUMP = 0.34;
  float h = relief(w, t);
  float hx = relief(w + vec2(EPS, 0.0), t);
  float hy = relief(w + vec2(0.0, EPS), t);
  vec3 n = normalize(vec3((h - hx) / EPS * BUMP, (h - hy) / EPS * BUMP, 1.0));

  // Luz desde arriba a la izquierda, mirando de frente.
  vec3 light = normalize(vec3(-0.45, 0.55, 0.7));
  vec3 halfway = normalize(light + vec3(0.0, 0.0, 1.0));
  float diffuse = max(dot(n, light), 0.0);
  float facing = max(dot(n, halfway), 0.0);
  float specular = pow(facing, 48.0);
  float sheen = pow(facing, 10.0);
  vec3 reflected = reflect(vec3(0.0, 0.0, -1.0), n);

  // Tono: la luz manda, el relieve y el reflejo lo matizan, y unas vetas
  // finas que siguen las curvas del relieve le dan el brillo del metal pulido.
  float tone = diffuse * 0.62 + (h * 0.5 + 0.5) * 0.28 + reflected.y * 0.25;
  tone += 0.07 * sin(h * 8.0 + reflected.x * 4.0);
  vec3 color = metalRamp(clamp(tone, 0.0, 1.0));

  // Sombras con un toque frío de acero, como un metal que refleja el cielo.
  color = mix(color, uSteel, (1.0 - smoothstep(0.0, 0.35, diffuse)) * 0.12);

  // Claro detrás del texto, para que se lea siempre.
  vec2 c = (uv - vec2(0.5, 0.55)) * vec2(aspect * 0.9, 1.25);
  float center = 1.0 - smoothstep(0.0, 0.62, length(c));
  color = mix(color, uBase, center * 0.55);

  // Un velo claro arriba, donde va el nav en reposo: los links son tinta
  // fina, y sobre el cobre oscuro no se leían.
  color = mix(color, uBase, smoothstep(0.8, 1.0, uv.y) * 0.4);

  // Brillos: el especular fino y un lustre durazno más abierto. Más suaves
  // detrás del texto.
  float shine = 1.0 - center * 0.45;
  color += (vec3(1.0, 0.97, 0.93) * specular * 0.55 + uPeach * sheen * 0.12) * shine;

  // Viñeta tibia hacia los bordes.
  float edge = smoothstep(0.35, 1.05, length((uv - 0.5) * vec2(aspect, 1.0) * 0.85));
  color = mix(color, uOrange * 0.92, edge * 0.14);

  gl_FragColor = vec4(min(color, vec3(1.0)), 1.0);
}
`;
