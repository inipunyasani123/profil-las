// Gambar garis lain buatan sendiri: proyek contoh (pagar, tangga, teralis, rangka) dan penampang atap.
// Semua garis memakai warna kertas di atas pelat gelap, ukuran memakai oranye. Teks minimal setara 12 px di HP.
import GambarKanopi from './GambarKanopi';

const T = { fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 500 };
const KERTAS = '#f1ebdd';
const API = '#ff8a3d';

function UkurH({ x1, x2, y, label }) {
  return (
    <g stroke={API} strokeWidth="1.5" fill="none">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1 - 5} y1={y + 5} x2={x1 + 5} y2={y - 5} />
      <line x1={x2 - 5} y1={y + 5} x2={x2 + 5} y2={y - 5} />
      <text x={(x1 + x2) / 2} y={y + 22} textAnchor="middle" fill={API} stroke="none" style={T}>
        {label}
      </text>
    </g>
  );
}
function UkurV({ x, y1, y2, label }) {
  const my = (y1 + y2) / 2;
  return (
    <g stroke={API} strokeWidth="1.5" fill="none">
      <line x1={x} y1={y1} x2={x} y2={y2} />
      <line x1={x - 5} y1={y1 + 5} x2={x + 5} y2={y1 - 5} />
      <line x1={x - 5} y1={y2 + 5} x2={x + 5} y2={y2 - 5} />
      <text x={x - 13} y={my} textAnchor="middle" dominantBaseline="middle" transform={`rotate(-90 ${x - 13} ${my})`} fill={API} stroke="none" style={T}>
        {label}
      </text>
    </g>
  );
}

function Pagar() {
  const bars = Array.from({ length: 26 }, (_, i) => 110 + i * 10.4);
  return (
    <>
      <path d="M20 262H460" />
      <rect x="66" y="118" width="22" height="144" />
      <rect x="100" y="138" width="280" height="112" />
      <path d="M100 148H380M100 240H380" />
      <g strokeWidth="1.3">
        {bars.map((x) => (
          <path key={x} d={`M${x.toFixed(1)} 148V240`} />
        ))}
      </g>
      <rect x="104" y="152" width="64" height="84" stroke={API} strokeWidth="2" fill="#141311" />
      <circle cx="158" cy="196" r="4.5" fill={API} stroke="none" />
      <path d="M380 138H462V250H380" strokeDasharray="5 5" opacity=".6" />
      <path d="M392 194H448M440 186L448 194L440 202" stroke={API} />
      <path d="M96 256H470" strokeWidth="2.2" />
      <circle cx="140" cy="253" r="3.6" />
      <circle cx="340" cy="253" r="3.6" />
      <UkurH x1={100} x2={380} y={288} label="4,0 m" />
      <UkurV x={46} y1={138} y2={250} label="1,6 m" />
      <text x="104" y="126" textAnchor="start" fill={KERTAS} stroke="none" style={T}>pintu kecil</text>
    </>
  );
}

function Tangga() {
  const run = 15.8;
  const rise = 13.57;
  const x0 = 70;
  const y0 = 262;
  const pts = [[x0, y0]];
  for (let i = 0; i < 14; i += 1) {
    pts.push([x0 + i * run, y0 - (i + 1) * rise]);
    pts.push([x0 + (i + 1) * run, y0 - (i + 1) * rise]);
  }
  const topX = x0 + 14 * run;
  const topY = y0 - 14 * rise;
  const d = 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
  const tiang = [0, 3, 6, 9, 12].map((i) => [x0 + i * run, y0 - (i + 1) * rise]);
  tiang.push([topX, topY]);
  return (
    <>
      <path d="M24 262H456" />
      <path d={d} strokeWidth="2.2" />
      <path d={`M${(x0 + 20).toFixed(1)} 262L${topX.toFixed(1)} ${(topY + 16).toFixed(1)}`} />
      <path d={`M${topX.toFixed(1)} ${topY.toFixed(1)}H452M${topX.toFixed(1)} ${(topY + 14).toFixed(1)}H452`} />
      <g stroke={API}>
        <path d={`M${x0} ${(y0 - rise - 64).toFixed(1)}L${topX.toFixed(1)} ${(topY - 64).toFixed(1)}H${(topX + 56).toFixed(1)}`} strokeWidth="2.2" />
        {tiang.map(([x, y]) => (
          <path key={x} d={`M${x.toFixed(1)} ${y.toFixed(1)}V${(y - 64).toFixed(1)}`} />
        ))}
      </g>
      <UkurV x={36} y1={topY} y2={262} label="3,0 m" />
      <UkurH x1={x0} x2={topX} y={292} label="3,3 m" />
    </>
  );
}

function Teralis() {
  const tetap = Array.from({ length: 5 }, (_, i) => 152 + i * 24);
  const daun = Array.from({ length: 4 }, (_, i) => 288 + i * 16);
  return (
    <>
      <rect x="120" y="50" width="240" height="200" strokeWidth="3" />
      <rect x="130" y="60" width="220" height="180" />
      <path d="M272 60V240" strokeWidth="2.2" />
      <path d="M130 60L272 240M272 60L130 240" strokeWidth="1.4" />
      <g strokeWidth="1.3">
        {tetap.map((x) => (
          <path key={x} d={`M${x} 60V240`} />
        ))}
        <path d="M130 150H272" />
      </g>
      <g stroke={API}>
        <rect x="272" y="60" width="78" height="180" strokeWidth="2.2" />
        {daun.map((x) => (
          <path key={x} d={`M${x} 60V240`} strokeWidth="1.3" />
        ))}
        <rect x="346" y="92" width="8" height="18" fill="#141311" />
        <rect x="346" y="190" width="8" height="18" fill="#141311" />
        <circle cx="280" cy="150" r="4.5" fill={API} />
      </g>
      <text x="312" y="38" textAnchor="middle" fill={API} stroke="none" style={T}>daun buka</text>
      <UkurH x1={120} x2={360} y={282} label="120 cm" />
      <UkurV x={398} y1={50} y2={250} label="100 cm" />
    </>
  );
}

function Rangka() {
  return (
    <>
      <path d="M60 270H430" />
      <ellipse cx="243" cy="28" rx="42" ry="10" />
      <path d="M201 28V98M285 28V98" />
      <path d="M201 98A42 10 0 0 0 285 98" />
      <path d="M201 50A42 10 0 0 0 285 50M201 74A42 10 0 0 0 285 74" opacity=".45" />
      <path d="M176 98H310M176 108H310" strokeWidth="2.2" />
      <path d="M192 108V262M294 108V262" strokeWidth="2.6" />
      <path d="M192 186H294" />
      <path d="M192 108L294 186M294 108L192 186M192 186L294 262M294 186L192 262" strokeWidth="1.4" />
      <rect x="178" y="262" width="30" height="8" />
      <rect x="279" y="262" width="30" height="8" />
      <circle cx="186" cy="266" r="2" />
      <circle cx="200" cy="266" r="2" />
      <circle cx="287" cy="266" r="2" />
      <circle cx="301" cy="266" r="2" />
      <UkurV x={130} y1={98} y2={270} label="2,0 m" />
      <UkurH x1={192} x2={294} y={294} label="1,2 m" />
    </>
  );
}

const ISI = { pagar: Pagar, tangga: Tangga, teralis: Teralis, rangka: Rangka };
const JUDUL = {
  pagar: 'Gambar tampak depan pagar geser 4 meter dengan pintu kecil di sisi kiri',
  tangga: 'Gambar tampak samping tangga lurus setinggi 3 meter dengan pegangan',
  teralis: 'Gambar tampak depan teralis jendela 120 kali 100 sentimeter dengan satu daun buka',
  rangka: 'Gambar tampak depan rangka tandon air setinggi 2 meter dengan palang silang',
};

export default function GambarProyek({ id, className = '' }) {
  if (id === 'kanopi') {
    return <GambarKanopi model="lengkung" lebar={3} panjang={5} atap="poli" gaya="garis" teks={26} className={className} />;
  }
  const Isi = ISI[id];
  if (!Isi) return null;
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label={JUDUL[id]} className={`block h-auto w-full ${className}`} fill="none" stroke={KERTAS} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <Isi />
    </svg>
  );
}

// Penampang dua jenis atap untuk artikel (tidak berskala).
export function PenampangAtap({ className = '' }) {
  const alur = Array.from({ length: 14 }, (_, i) => 28 + i * 13);
  const gelombang = (y, a = 11) => {
    let d = `M240 ${y}`;
    for (let i = 0; i < 3; i += 1) d += ` q15 ${-a} 30 0 q15 ${a} 30 0`;
    return d;
  };
  return (
    <svg viewBox="0 0 480 250" role="img" aria-label="Penampang atap polikarbonat berongga yang meneruskan cahaya, dan atap uPVC bergelombang berlapis yang menahan cahaya" className={`block h-auto w-full ${className}`} fill="none" stroke={KERTAS} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <g stroke={API} strokeWidth="2">
        {[44, 100, 156].map((x) => (
          <path key={x} d={`M${x} 14V140M${x - 6} 132L${x} 140L${x + 6} 132`} />
        ))}
        {[262, 296, 330, 364, 398].map((x) => (
          <path key={x} d={`M${x} 14V64`} />
        ))}
      </g>
      <rect x="28" y="60" width="182" height="30" />
      <g strokeWidth="1.3">
        {alur.map((x) => (
          <path key={x} d={`M${x} 60V90`} />
        ))}
      </g>
      <path d={gelombang(84)} strokeWidth="2.2" />
      <path d={gelombang(100)} strokeWidth="1.4" opacity=".7" />
      <path d={gelombang(116)} strokeWidth="1.4" opacity=".5" />
      <text x="119" y="186" textAnchor="middle" fill={KERTAS} stroke="none" style={T}>Polikarbonat</text>
      <text x="119" y="208" textAnchor="middle" fill={API} stroke="none" style={T}>cahaya tembus</text>
      <text x="330" y="186" textAnchor="middle" fill={KERTAS} stroke="none" style={T}>uPVC berlapis</text>
      <text x="330" y="208" textAnchor="middle" fill={API} stroke="none" style={T}>cahaya tertahan</text>
    </svg>
  );
}
