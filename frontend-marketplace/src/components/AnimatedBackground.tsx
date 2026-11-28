import type { CSSProperties } from 'react';

// Estilos en línea que aceptan variables CSS (--nombre)
type StyleWithVars = CSSProperties & Record<`--${string}`, string>;
const withVars = (style: StyleWithVars): CSSProperties => style;

interface Blob {
  color: string;
  size: string;
  top: string;
  left: string;
  animation: 'blob-a' | 'blob-b' | 'blob-c';
  duration: string;
  delay: string;
}

interface Shape {
  kind: 'circle' | 'ring';
  color: string;
  size: number;
  top: string;
  left: string;
  duration: string;
  delay: string;
}

// Manchas grandes y difuminadas (colores vivos con opacidad baja)
const blobs: Blob[] = [
  { color: 'rgba(230, 0, 35, 0.20)', size: 'clamp(320px, 42vw, 640px)', top: '-12%', left: '-10%', animation: 'blob-a', duration: '26s', delay: '0s' },
  { color: 'rgba(255, 127, 102, 0.38)', size: 'clamp(300px, 38vw, 580px)', top: '8%', left: '62%', animation: 'blob-b', duration: '31s', delay: '-6s' },
  { color: 'rgba(255, 186, 133, 0.45)', size: 'clamp(280px, 36vw, 560px)', top: '52%', left: '-6%', animation: 'blob-c', duration: '22s', delay: '-11s' },
  { color: 'rgba(186, 148, 255, 0.40)', size: 'clamp(320px, 40vw, 620px)', top: '58%', left: '58%', animation: 'blob-a', duration: '35s', delay: '-17s' },
  { color: 'rgba(118, 196, 255, 0.34)', size: 'clamp(240px, 30vw, 480px)', top: '30%', left: '30%', animation: 'blob-b', duration: '28s', delay: '-4s' },
  { color: 'rgba(255, 222, 110, 0.38)', size: 'clamp(220px, 28vw, 440px)', top: '-8%', left: '36%', animation: 'blob-c', duration: '19s', delay: '-9s' },
];

// Formas pequeñas que suben y bajan lento
const shapes: Shape[] = [
  { kind: 'circle', color: 'rgba(230, 0, 35, 0.35)', size: 14, top: '18%', left: '12%', duration: '9s', delay: '0s' },
  { kind: 'ring', color: 'rgba(186, 148, 255, 0.65)', size: 34, top: '26%', left: '84%', duration: '12s', delay: '-3s' },
  { kind: 'circle', color: 'rgba(255, 186, 133, 0.75)', size: 22, top: '72%', left: '8%', duration: '11s', delay: '-5s' },
  { kind: 'ring', color: 'rgba(255, 127, 102, 0.6)', size: 46, top: '82%', left: '70%', duration: '14s', delay: '-1s' },
  { kind: 'circle', color: 'rgba(118, 196, 255, 0.6)', size: 18, top: '48%', left: '92%', duration: '10s', delay: '-7s' },
  { kind: 'ring', color: 'rgba(230, 0, 35, 0.35)', size: 26, top: '10%', left: '52%', duration: '13s', delay: '-6s' },
  { kind: 'circle', color: 'rgba(255, 222, 110, 0.8)', size: 12, top: '62%', left: '42%', duration: '8s', delay: '-2s' },
  { kind: 'ring', color: 'rgba(118, 196, 255, 0.55)', size: 20, top: '40%', left: '4%', duration: '15s', delay: '-8s' },
];

// Fondo decorativo fijo detrás de todo el contenido (solo CSS, sin JavaScript)
export default function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="animated-bg">
      {blobs.map((blob, i) => (
        <span
          key={`blob-${i}`}
          className={`bg-blob ${blob.animation}`}
          style={withVars({
            background: blob.color,
            width: blob.size,
            height: blob.size,
            top: blob.top,
            left: blob.left,
            '--blob-duration': blob.duration,
            '--blob-delay': blob.delay,
          })}
        />
      ))}

      {shapes.map((shape, i) => (
        <span
          key={`shape-${i}`}
          className="bg-shape"
          style={withVars({
            width: shape.size,
            height: shape.size,
            top: shape.top,
            left: shape.left,
            ...(shape.kind === 'circle'
              ? { background: shape.color }
              : { border: `2px solid ${shape.color}` }),
            '--shape-duration': shape.duration,
            '--shape-delay': shape.delay,
          })}
        />
      ))}
    </div>
  );
}
