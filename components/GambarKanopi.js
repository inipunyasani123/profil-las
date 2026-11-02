// Gambar kerja kanopi dalam proyeksi miring (oblique). Dipakai di beranda, layanan, dan halaman Rancang Kanopi.
// Murni SVG tanpa hook, jadi aman dipakai di komponen server maupun klien.
// gaya="kertas": cat berwarna di atas kertas gambar. gaya="garis": garis putih di atas pelat gelap.
import { geometri, tiang, fmtM, cariWarna, cariModel, cariAtap } from '@/lib/kanopi';

const K = 0.55;
const TH = (32 * Math.PI) / 180;
const DX = K * Math.cos(TH);
const DY = K * Math.sin(TH);
const VW = 640;
const VH = 400;
const r1 = (n) => Math.round(n * 10) / 10;

const ATAP_GAYA = {
  poli: { fill: '#7fb4c8', op: 0.4, rib: '#ffffff', ribOp: 0.75, langkah: 0.5 },
  upvc: { fill: '#a08f76', op: 0.93, rib: '#6c5d48', ribOp: 0.9, langkah: 0.4 },
  spandek: { fill: '#bcc1c8', op: 0.96, rib: '#868d96', ribOp: 0.95, langkah: 0.3 },
};

function Dim({ a, b, n, off, label, warna, teks = 23 }) {
  const p1 = [a[0] + n[0] * off, a[1] + n[1] * off];
  const p2 = [b[0] + n[0] * off, b[1] + n[1] * off];
  let ang = (Math.atan2(p2[1] - p1[1], p2[0] - p1[0]) * 180) / Math.PI;
  if (ang > 90 || ang < -90) ang += 180;
  const lx = (p1[0] + p2[0]) / 2 + n[0] * 17;
  const ly = (p1[1] + p2[1]) / 2 + n[1] * 17;
  return (
    <g stroke={warna} strokeWidth="1.5" fill="none">
      <line x1={r1(a[0])} y1={r1(a[1])} x2={r1(p1[0] + n[0] * 5)} y2={r1(p1[1] + n[1] * 5)} strokeOpacity="0.55" />
      <line x1={r1(b[0])} y1={r1(b[1])} x2={r1(p2[0] + n[0] * 5)} y2={r1(p2[1] + n[1] * 5)} strokeOpacity="0.55" />
      <line x1={r1(p1[0])} y1={r1(p1[1])} x2={r1(p2[0])} y2={r1(p2[1])} />
      <line x1={r1(p1[0] - 5)} y1={r1(p1[1] + 5)} x2={r1(p1[0] + 5)} y2={r1(p1[1] - 5)} />
      <line x1={r1(p2[0] - 5)} y1={r1(p2[1] + 5)} x2={r1(p2[0] + 5)} y2={r1(p2[1] - 5)} />
      <text
        x={r1(lx)}
        y={r1(ly)}
        transform={`rotate(${r1(ang)} ${r1(lx)} ${r1(ly)})`}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={warna}
        stroke="none"
        style={{ fontFamily: 'var(--font-mono)', fontSize: teks, fontWeight: 500 }}
      >
        {label}
      </text>
    </g>
  );
}

export default function GambarKanopi({
  model = 'lengkung',
  lebar = 3,
  panjang = 5,
  warna = 'hitam',
  atap = 'poli',
  gaya = 'kertas',
  ukuran = true,
  gurat = false,
  className = '',
  label,
  teks = 23,
}) {
  const W = lebar;
  const L = panjang;
  const kertas = gaya === 'kertas';
  const g = geometri(model, W);
  const cat = cariWarna(warna).hex;
  const ag = ATAP_GAYA[atap] || ATAP_GAYA.poli;

  const ML = ukuran ? 54 : 18;
  const MR = ukuran ? 82 : 18;
  const MT = 18;
  const MB = ukuran ? 72 : 22;
  const totW = W + L * DX;
  const totH = g.puncak + L * DY;
  const s = Math.min((VW - ML - MR) / totW, (VH - MT - MB) / totH);
  const ox = ML + (VW - ML - MR - s * totW) / 2;
  const oy = VH - MB - (VH - MT - MB - s * totH) / 2;
  const P = (x, y, z) => [ox + (x + y * DX) * s, oy - (z + y * DY) * s];
  const pt = (x, y, z) => P(x, y, z).map(r1).join(' ');

  const zTepi = (y) => (model === 'lengkung' ? g.ht : g.hf + ((g.hb - g.hf) * y) / L);
  const zAtap = (x, y) => (model === 'lengkung' ? g.ht + g.rise * (1 - Math.pow((2 * x) / W - 1, 2)) : zTepi(y));

  const c = kertas
    ? { lantai: '#e3dcc8', kisi: '#cbc2aa', garis: '#17140f', ukur: '#b83d00', tepi: '#17140f' }
    : { lantai: 'none', kisi: '#4a443b', garis: '#f1ebdd', ukur: '#ff8a3d', tepi: '#ff8a3d' };

  // batang rangka: kertas = isi cat + garis tepi gelap; garis = satu garis putih
  let n = 0;
  const Batang = ({ d, w = 4, anim = false }) => {
    n += 1;
    const delay = { animationDelay: `${(0.15 + n * 0.035).toFixed(2)}s` };
    if (kertas)
      return (
        <g>
          <path d={d} fill="none" stroke="#17140f" strokeWidth={w + 2.8} strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} fill="none" stroke={cat} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    return (
      <path
        d={d}
        fill="none"
        stroke={c.garis}
        strokeWidth={Math.max(1.6, w * 0.5)}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...(gurat && anim ? { pathLength: 1, className: 'g', style: delay } : {})}
      />
    );
  };
  const garisD = (a, b) => `M${a} L${b}`;

  // geometri rangka
  const nR = Math.max(1, Math.round(L / 1.2));
  const ysR = Array.from({ length: nR + 1 }, (_, i) => (L * i) / nR);
  const t = tiang(L);
  const ysT = Array.from({ length: t.perSisi }, (_, i) => (L * i) / (t.perSisi - 1));
  const lengkung = model === 'lengkung';

  const atapD = lengkung
    ? `M${pt(0, 0, g.ht)} Q${pt(W / 2, 0, g.ht + 2 * g.rise)} ${pt(W, 0, g.ht)} L${pt(W, L, g.ht)} Q${pt(W / 2, L, g.ht + 2 * g.rise)} ${pt(0, L, g.ht)} Z`
    : `M${pt(0, 0, g.hf)} L${pt(W, 0, g.hf)} L${pt(W, L, g.hb)} L${pt(0, L, g.hb)} Z`;
  const nRib = Math.max(2, Math.floor(W / ag.langkah));
  const ribs = Array.from({ length: nRib - 1 }, (_, i) => ((i + 1) * W) / nRib);

  const tiangD = (x, y) => garisD(pt(x, y, 0), pt(x, y, zTepi(y)));
  const lantaiD = `M${pt(0, 0, 0)} L${pt(W, 0, 0)} L${pt(W, L, 0)} L${pt(0, L, 0)} Z`;

  const kiriBawah = P(0, 0, 0);
  const kananBawah = P(W, 0, 0);
  const kananBelakang = P(W, L, 0);
  const tinggiKiri = P(0, 0, g.ht);
  const dn = Math.hypot(DY, DX);
  const nL = [DY / dn, DX / dn];

  const judul =
    label ||
    `Gambar kanopi ${cariModel(model).nama.toLowerCase()} ${fmtM(W)} kali ${fmtM(L)} meter, atap ${cariAtap(atap).nama}, cat ${cariWarna(warna).nama.toLowerCase()}`;

  return (
    <svg viewBox={`0 0 ${VW} ${VH}`} role="img" aria-label={judul} className={`${gurat ? 'gurat ' : ''}block h-auto w-full ${className}`} preserveAspectRatio="xMidYMid meet">
      {/* lantai dan kisi 1 m */}
      <path d={lantaiD} fill={c.lantai} stroke={c.kisi} strokeWidth="1.2" />
      <g stroke={c.kisi} strokeWidth="1" fill="none">
        {Array.from({ length: Math.floor(W) }, (_, i) => i + 1).map((x) => (
          <path key={`x${x}`} d={garisD(pt(x, 0, 0), pt(x, L, 0))} />
        ))}
        {Array.from({ length: Math.floor(L) }, (_, i) => i + 1).map((y) => (
          <path key={`y${y}`} d={garisD(pt(0, y, 0), pt(W, y, 0))} />
        ))}
      </g>

      {/* tiang belakang dan tengah */}
      {[...ysT]
        .filter((y) => y > 0)
        .reverse()
        .map((y) => (
          <g key={`t${y}`}>
            <Batang d={tiangD(0, y)} w={5.5} />
            <Batang d={tiangD(W, y)} w={5.5} />
          </g>
        ))}

      {/* atap */}
      <path d={atapD} fill={kertas ? ag.fill : 'none'} fillOpacity={kertas ? ag.op : 0} stroke={c.tepi} strokeWidth={kertas ? 1.4 : 2} strokeLinejoin="round" {...(gurat ? { pathLength: 1, className: 'g' } : {})} />
      <g stroke={kertas ? ag.rib : c.garis} strokeOpacity={kertas ? ag.ribOp : 0.28} strokeWidth="1.1" fill="none">
        {ribs.map((x) => (
          <path key={`r${x}`} d={garisD(pt(x, 0, zAtap(x, 0)), pt(x, L, zAtap(x, L)))} />
        ))}
      </g>

      {/* rangka atap */}
      {lengkung ? (
        <>
          {ysR.map((y, i) => (
            <Batang key={`a${i}`} anim d={`M${pt(0, y, g.ht)} Q${pt(W / 2, y, g.ht + 2 * g.rise)} ${pt(W, y, g.ht)}`} w={i === 0 || i === nR ? 4.5 : 3} />
          ))}
          <Batang anim d={garisD(pt(0, 0, g.ht), pt(0, L, g.ht))} w={4.5} />
          <Batang anim d={garisD(pt(W, 0, g.ht), pt(W, L, g.ht))} w={4.5} />
          {[W / 4, W / 2, (3 * W) / 4].map((x) => (
            <Batang key={`p${x}`} d={garisD(pt(x, 0, zAtap(x, 0)), pt(x, L, zAtap(x, L)))} w={2.4} />
          ))}
        </>
      ) : (
        <>
          <Batang anim d={garisD(pt(0, L, g.hb), pt(W, L, g.hb))} w={4.5} />
          <Batang anim d={garisD(pt(0, 0, g.hf), pt(0, L, g.hb))} w={4.5} />
          <Batang anim d={garisD(pt(W, 0, g.hf), pt(W, L, g.hb))} w={4.5} />
          {ysR.slice(1, -1).map((y) => (
            <Batang key={`a${y}`} d={garisD(pt(0, y, zTepi(y)), pt(W, y, zTepi(y)))} w={3} />
          ))}
          <Batang d={garisD(pt(W / 2, 0, zTepi(0)), pt(W / 2, L, zTepi(L)))} w={2.4} />
          <Batang anim d={garisD(pt(0, 0, g.hf), pt(W, 0, g.hf))} w={4.5} />
        </>
      )}

      {/* tiang depan */}
      <Batang anim d={tiangD(0, 0)} w={5.5} />
      <Batang anim d={tiangD(W, 0)} w={5.5} />

      {/* ukuran */}
      {ukuran && (
        <g>
          <Dim a={kiriBawah} b={kananBawah} n={[0, 1]} off={26} label={`${fmtM(W)} m`} warna={c.ukur} teks={teks} />
          <Dim a={kananBawah} b={kananBelakang} n={nL} off={26} label={`${fmtM(L)} m`} warna={c.ukur} teks={teks} />
          <Dim a={kiriBawah} b={[kiriBawah[0], tinggiKiri[1]]} n={[-1, 0]} off={24} label={`${fmtM(g.ht)} m`} warna={c.ukur} teks={teks} />
        </g>
      )}
    </svg>
  );
}

// Tiga ikon model (tampak depan) untuk pilihan model dan tautan cepat.
export function MiniModel({ model, className = '' }) {
  return (
    <svg viewBox="0 0 80 52" aria-hidden="true" className={`block h-auto w-full ${className}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 48H76" strokeWidth="1.6" opacity=".55" />
      {model === 'datar' && (
        <>
          <path d="M8 15L72 12" />
          <path d="M12 14.8V48M68 12.2V48" />
        </>
      )}
      {model === 'lengkung' && (
        <>
          <path d="M8 24Q40 -6 72 24" />
          <path d="M8 24V48M72 24V48" />
        </>
      )}
      {model === 'miring' && (
        <>
          <path d="M8 30L72 8" />
          <path d="M12 28.6V48M68 9.4V48" />
        </>
      )}
    </svg>
  );
}
