// Tiga tokoh bengkel dalam gaya piktogram: kepala polos tanpa wajah (helm, topi, atau masker menutupi).
// Dibuat sendiri dengan SVG; bukan foto orang sungguhan.
const BADAN = '#cdc6b8';
const BADAN2 = '#a8a193';
const GELAP = '#2c2823';
const HITAM = '#0d0c0b';
const API = '#ff6a1a';
const LAS = '#ffd27a';
const KERTAS = '#f1ebdd';

function Percikan({ x, y, n = 8, r1 = 7, r2 = 22 }) {
  return (
    <g stroke={LAS} strokeWidth="2.4" strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => {
        const a = (-170 + (i * 160) / (n - 1)) * (Math.PI / 180);
        const l2 = r2 - (i % 2) * 7;
        return <path key={i} d={`M${(x + Math.cos(a) * r1).toFixed(1)} ${(y + Math.sin(a) * r1).toFixed(1)}L${(x + Math.cos(a) * l2).toFixed(1)} ${(y + Math.sin(a) * l2).toFixed(1)}`} />;
      })}
    </g>
  );
}

function TukangLas() {
  return (
    <>
      <path d="M10 250H190" stroke="#4a443b" strokeWidth="2" />
      <path d="M126 192H196" stroke={BADAN2} strokeWidth="6" strokeLinecap="round" />
      <path d="M134 194L128 250M188 194L194 250" stroke={BADAN2} strokeWidth="5" strokeLinecap="round" />
      <rect x="138" y="170" width="58" height="16" fill={BADAN2} stroke={GELAP} strokeWidth="2" />
      <rect x="62" y="150" width="18" height="92" fill={GELAP} />
      <rect x="84" y="150" width="18" height="92" fill={GELAP} />
      <rect x="56" y="238" width="26" height="12" rx="3" fill={HITAM} />
      <rect x="82" y="238" width="26" height="12" rx="3" fill={HITAM} />
      <rect x="56" y="86" width="52" height="70" rx="10" fill={BADAN} />
      <rect x="56" y="142" width="52" height="8" fill={API} />
      <path d="M62 98L50 138" stroke={BADAN} strokeWidth="15" strokeLinecap="round" />
      <circle cx="49" cy="146" r="9" fill={API} />
      <path d="M102 98L128 120L156 134" stroke={BADAN} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="160" cy="136" r="9" fill={API} />
      <path d="M164 140L186 166" stroke={KERTAS} strokeWidth="3" strokeLinecap="round" />
      <path d="M62 62a20 20 0 0 1 40 0v14a6 6 0 0 1-6 6H68a6 6 0 0 1-6-6z" fill="#4a443b" />
      <rect x="62" y="48" width="40" height="5" fill={API} />
      <rect x="68" y="58" width="30" height="17" rx="3" fill={HITAM} />
      <path d="M74 62L82 70" stroke={LAS} strokeWidth="2" opacity=".55" strokeLinecap="round" />
      <Percikan x={188} y={166} />
    </>
  );
}

function JuruUkur() {
  return (
    <>
      <path d="M10 250H190" stroke="#4a443b" strokeWidth="2" />
      <rect x="176" y="112" width="8" height="138" fill={BADAN2} />
      <path d="M134 142H176" stroke={LAS} strokeWidth="5" strokeLinecap="round" />
      <path d="M144 136V148M154 136V148M164 136V148" stroke={HITAM} strokeWidth="1.6" />
      <rect x="68" y="152" width="18" height="90" fill={GELAP} />
      <rect x="92" y="152" width="18" height="90" fill={GELAP} />
      <rect x="62" y="238" width="26" height="12" rx="3" fill={HITAM} />
      <rect x="88" y="238" width="26" height="12" rx="3" fill={HITAM} />
      <rect x="62" y="88" width="56" height="70" rx="10" fill={BADAN} />
      <rect x="62" y="88" width="17" height="70" fill={API} />
      <rect x="101" y="88" width="17" height="70" fill={API} />
      <path d="M62 128H118" stroke={KERTAS} strokeWidth="3" />
      <path d="M112 100L130 124L128 142" stroke={BADAN} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="116" y="130" width="22" height="18" rx="4" fill={API} stroke={HITAM} strokeWidth="2" />
      <path d="M68 100L56 138" stroke={BADAN} strokeWidth="15" strokeLinecap="round" />
      <rect x="26" y="126" width="54" height="12" rx="6" transform="rotate(-30 53 132)" fill={KERTAS} stroke={BADAN2} strokeWidth="2" />
      <circle cx="90" cy="64" r="21" fill={BADAN} />
      <path d="M68 62a22 22 0 0 1 44 0z" fill={API} />
      <rect x="96" y="58" width="32" height="7" rx="3" fill={API} />
    </>
  );
}

function TukangCat() {
  return (
    <>
      <path d="M10 250H190" stroke="#4a443b" strokeWidth="2" />
      <rect x="150" y="80" width="40" height="170" fill={BADAN2} opacity=".4" />
      <rect x="150" y="80" width="40" height="92" fill={API} />
      <path d="M160 172v14M172 172v22M182 172v10" stroke={API} strokeWidth="5" strokeLinecap="round" />
      <rect x="62" y="152" width="18" height="90" fill={KERTAS} />
      <rect x="84" y="152" width="18" height="90" fill={KERTAS} />
      <rect x="56" y="238" width="26" height="12" rx="3" fill={HITAM} />
      <rect x="82" y="238" width="26" height="12" rx="3" fill={HITAM} />
      <rect x="54" y="88" width="56" height="70" rx="10" fill={KERTAS} />
      <circle cx="68" cy="130" r="4" fill={API} />
      <circle cx="96" cy="108" r="3" fill={API} />
      <circle cx="84" cy="146" r="5" fill={API} />
      <path d="M60 100L50 138" stroke={KERTAS} strokeWidth="15" strokeLinecap="round" />
      <circle cx="49" cy="146" r="9" fill={API} />
      <path d="M104 100L124 110L132 114" stroke={KERTAS} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="134" cy="114" r="9" fill={API} />
      <path d="M140 114H146" stroke={BADAN2} strokeWidth="4" strokeLinecap="round" />
      <rect x="143" y="76" width="14" height="52" rx="7" fill={API} stroke={HITAM} strokeWidth="2" />
      <circle cx="82" cy="64" r="21" fill={BADAN} />
      <path d="M60 60a22 22 0 0 1 44 0z" fill="#4a443b" />
      <rect x="88" y="62" width="26" height="20" rx="10" fill="#4a443b" />
      <circle cx="106" cy="72" r="5" fill={API} />
    </>
  );
}

const ISI = { las: TukangLas, ukur: JuruUkur, cat: TukangCat };
const LABEL = {
  las: 'Ilustrasi tukang las memakai helm las dan sarung tangan, mengelas sebuah balok besi di atas meja kerja',
  ukur: 'Ilustrasi juru ukur memakai topi dan rompi, memegang meteran dan gulungan gambar',
  cat: 'Ilustrasi tukang cat memakai masker, mengecat pelat besi dengan rol',
};

export default function Tokoh({ id, className = '' }) {
  const Isi = ISI[id];
  if (!Isi) return null;
  return (
    <svg viewBox="0 0 200 260" role="img" aria-label={LABEL[id]} className={`block h-auto w-full ${className}`}>
      <Isi />
    </svg>
  );
}
