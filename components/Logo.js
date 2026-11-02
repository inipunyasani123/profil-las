// Tanda merek: pelat oranye dengan dua sudut dipotong dan percikan di tengahnya + nama dalam huruf Staatliches.
export function Tanda({ ukuran = 30, className = '' }) {
  const sinar = Array.from({ length: 8 }, (_, i) => {
    const a = (i * 45 * Math.PI) / 180;
    const r2 = i % 2 === 0 ? 10.5 : 7;
    return [Math.cos(a) * 3.2, Math.sin(a) * 3.2, Math.cos(a) * r2, Math.sin(a) * r2];
  });
  return (
    <svg viewBox="0 0 32 32" width={ukuran} height={ukuran} aria-hidden="true" focusable="false" className={className}>
      <path d="M0 0H24L32 8V32H8L0 24Z" fill="#ff6a1a" />
      <g transform="translate(16 16)" stroke="#0d0c0b" strokeWidth="2.3" strokeLinecap="round">
        {sinar.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1.toFixed(2)} y1={y1.toFixed(2)} x2={x2.toFixed(2)} y2={y2.toFixed(2)} />
        ))}
      </g>
    </svg>
  );
}

export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Tanda />
      <span className="font-display text-[1.7rem] uppercase leading-none tracking-[0.07em] text-kertas">Gurat Baja</span>
    </span>
  );
}
