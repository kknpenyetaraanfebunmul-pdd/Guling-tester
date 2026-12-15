import Reveal from '@/components/Reveal';
import { ageGroups } from '@/lib/mockData';
import { getAdminList } from '@/lib/db';

const defaultCards = [
  { id: 'd1', title: 'Penduduk', subtitle: '4.820', meta: 'Jiwa', visible: true },
  { id: 'd2', title: 'Kepala Keluarga', subtitle: '1.390', meta: 'KK', visible: true },
  { id: 'd3', title: 'Laki-laki', subtitle: '2.410', meta: 'Jiwa', visible: true },
  { id: 'd4', title: 'Perempuan', subtitle: '2.410', meta: 'Jiwa', visible: true },
  { id: 'd5', title: 'Dusun', subtitle: '6', meta: 'Wilayah', visible: true },
  { id: 'd6', title: 'RT / RW', subtitle: '18 / 6', meta: 'Wilayah', visible: true },
  { id: 'd7', title: 'Usia produktif', subtitle: '3.110', meta: 'Jiwa', visible: true },
  { id: 'd8', title: 'Luas wilayah', subtitle: '486,2', meta: 'Hektare', visible: true },
];

export default function Data() { const cards = getAdminList('data', defaultCards).filter((item) => item.visible); const max = Math.max(...ageGroups.map((item) => item.value)); return <><section className="page-hero"><div className="container"><span className="eyebrow">DATA TERBUKA</span><h1>Data Desa</h1><p>Ringkasan data kependudukan dan perkembangan Kelurahan Gunung Lingai.</p></div></section><section className="section"><div className="container"><div className="data-cards">{cards.map((item, index) => <Reveal key={item.id} delay={index * 60}><article className="data-card"><span>{item.title}</span><strong>{item.subtitle}</strong><span>{item.meta}</span></article></Reveal>)}</div><Reveal><article className="content-card chart-card"><div className="section-heading"><div><span className="eyebrow">KEPENDUDUKAN</span><h2>Kelompok usia</h2></div><span className="muted" style={{ fontSize: 12 }}>Data 2026</span></div><div className="bar-chart">{ageGroups.map((group) => <div className="bar-column" key={group.label}><div className="bar" style={{ height: `${(group.value / max) * 100}%` }} title={`${group.value} jiwa`} /><small>{group.label}</small></div>)}</div></article></Reveal><Reveal delay={80}><article className="idm-card"><div><h2>Status IDM Kelurahan Gunung Lingai</h2><p>Indeks Desa Membangun berdasarkan pembaruan terakhir.</p></div><span className="idm-badge">Desa Maju</span></article></Reveal></div></section></>; }
