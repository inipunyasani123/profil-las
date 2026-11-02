// Peta ilustrasi buatan sendiri (bukan peta sungguhan): jalan rekaan, sungai, dan penanda bengkel.
export default function PetaContoh({ className = '' }) {
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label="Peta ilustrasi sederhana dengan jalan rekaan dan penanda Gurat Baja, bukan peta sungguhan" className={`block h-auto w-full ${className}`}>
      <rect width="480" height="320" fill="#141311" />
      <g stroke="#26231f" strokeWidth="1">
        {Array.from({ length: 10 }, (_, i) => <path key={`v${i}`} d={`M${i * 48 + 24} 0V320`} />)}
        {Array.from({ length: 7 }, (_, i) => <path key={`h${i}`} d={`M0 ${i * 48 + 16}H480`} />)}
      </g>
      <path d="M-10 262C80 240 130 296 220 270C310 244 360 214 490 238" fill="none" stroke="#353029" strokeWidth="22" strokeLinecap="round" />
      <path d="M-10 262C80 240 130 296 220 270C310 244 360 214 490 238" fill="none" stroke="#4a443b" strokeWidth="1.5" strokeDasharray="3 8" strokeLinecap="round" />
      <g fill="none" stroke="#a8a193" strokeLinecap="round" strokeWidth="3">
        <path d="M-10 118H490" />
        <path d="M168 -10V330" />
        <path d="M-10 50L490 190" strokeWidth="2" />
      </g>
      <g fill="#26231f" stroke="#353029" strokeWidth="1.2">
        <rect x="190" y="132" width="56" height="34" />
        <rect x="258" y="132" width="40" height="34" />
        <rect x="80" y="132" width="64" height="34" />
        <rect x="190" y="70" width="44" height="34" />
        <rect x="320" y="132" width="84" height="34" />
      </g>
      <g transform="translate(222 118)">
        <circle r="26" fill="#ff6a1a" opacity=".18" />
        <g stroke="#ff8a3d" strokeWidth="2.6" strokeLinecap="round">
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * 45 * Math.PI) / 180;
            const r2 = i % 2 === 0 ? 17 : 11;
            return <line key={i} x1={(Math.cos(a) * 5).toFixed(1)} y1={(Math.sin(a) * 5).toFixed(1)} x2={(Math.cos(a) * r2).toFixed(1)} y2={(Math.sin(a) * r2).toFixed(1)} />;
          })}
        </g>
      </g>
      <text x="252" y="112" fill="#f1ebdd" style={{ fontFamily: 'var(--font-display)', fontSize: 26, letterSpacing: 1 }}>GURAT BAJA</text>
      <text x="14" y="108" fill="#a8a193" style={{ fontFamily: 'var(--font-mono)', fontSize: 17 }}>Jl. Percikan</text>
      <text x="182" y="310" fill="#a8a193" style={{ fontFamily: 'var(--font-mono)', fontSize: 17 }}>sungai (ilustrasi)</text>
    </svg>
  );
}
