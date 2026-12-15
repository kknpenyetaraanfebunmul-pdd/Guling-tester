import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { galleries } from '@/lib/mockData';
import { getAdminList } from '@/lib/db';

const defaultGalleries = galleries.map((g) => ({ id: g.id, title: g.title, subtitle: g.image, meta: g.date, visible: true }));

export default function Galeri() { const items = getAdminList('galeri', defaultGalleries).filter((item) => item.visible); const [selected,setSelected] = useState<{ title: string; subtitle: string } | null>(null); useEffect(() => { const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelected(null); }; document.addEventListener('keydown', onKey); return () => document.removeEventListener('keydown', onKey); }, []); return <><section className="page-hero"><div className="container"><span className="eyebrow">CERITA DALAM GAMBAR</span><h1>Galeri Desa</h1><p>Momen, kerja bersama, dan keseharian warga Kelurahan Gunung Lingai.</p></div></section><section className="section"><div className="container"><div className="gallery-grid">{items.map((item, index) => <Reveal key={item.id} delay={index * 60}><button className="gallery-item" onClick={() => setSelected(item)}><img src={item.subtitle} alt={item.title} /><span className="gallery-caption"><strong>{item.title}</strong><small>{item.meta}</small></span></button></Reveal>)}</div></div></section>{selected && <div className="lightbox" onClick={() => setSelected(null)}><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Tutup gambar"><X /></button><img src={selected.subtitle} alt={selected.title} onClick={(event) => event.stopPropagation()} /></div>}</>; }
