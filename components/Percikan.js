// Motif percikan las: sinar pendek-panjang yang memancar dari satu titik. Murni dekoratif.
const SINAR = [
  [-82, 16, 62, 2.6, 'las'], [-58, 12, 44, 2.2, 'api'], [-34, 14, 70, 2.8, 'las'], [-12, 12, 38, 2, 'api'],
  [12, 14, 58, 2.4, 'las'], [34, 16, 42, 2, 'api'], [58, 12, 66, 2.8, 'las'], [84, 14, 36, 2, 'api'],
  [108, 16, 60, 2.4, 'las'], [132, 12, 42, 2, 'api'], [156, 14, 68, 2.8, 'las'], [-168, 12, 40, 2, 'api'],
  [-146, 16, 54, 2.4, 'las'], [-122, 14, 34, 2, 'api'],
];
const WARNA = { las: '#ffd27a', api: '#ff8a3d' };

export default function Percikan({ className = '', animasi = false }) {
  return (
    <svg viewBox="-84 -84 168 168" aria-hidden="true" focusable="false" className={`${animasi ? 'percikan ' : ''}block ${className}`} fill="none" strokeLinecap="round">
      {SINAR.map(([a, r1, r2, w, k], i) => {
        const t = (a * Math.PI) / 180;
        return (
          <line
            key={a}
            x1={(Math.cos(t) * r1).toFixed(1)}
            y1={(Math.sin(t) * r1).toFixed(1)}
            x2={(Math.cos(t) * r2).toFixed(1)}
            y2={(Math.sin(t) * r2).toFixed(1)}
            stroke={WARNA[k]}
            strokeWidth={w}
            style={animasi ? { animationDelay: `${((i * 0.37) % 3).toFixed(2)}s` } : undefined}
          />
        );
      })}
      <circle r="6" fill="#fff4d6" />
      <circle r="3" fill="#ff6a1a" />
    </svg>
  );
}
