import { ShoppingBag } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { umkms } from '@/lib/mockData';
import { getAdminList } from '@/lib/db';

const defaultUmkms = umkms.map((u) => ({ id: u.id, title: u.name, subtitle: u.seller, meta: `Rp ${u.price.toLocaleString('id-ID')} · ${u.phone}`, visible: true }));

export default function Umkm() { const items = getAdminList('umkm', defaultUmkms).filter((u) => u.visible); return <><section className="page-hero"><div className="container"><span className="eyebrow">PRODUK WARGA</span><h1>Ekonomi & UMKM</h1><p>Temukan produk pilihan warga dan dukung usaha lokal Kelurahan Gunung Lingai.</p></div></section><section className="section"><div className="container"><div className="umkm-grid">{items.map((item, index) => { const orig = umkms.find((u) => u.id === item.id); const img = orig?.image || 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=800'; const phone = orig?.phone || '6281234567890'; return <Reveal key={item.id} delay={index * 70}><article className="product-card"><img src={img} alt={item.title} /><div className="product-body"><h3>{item.title}</h3><p>Oleh {item.subtitle}</p><div className="price-row"><strong>{item.meta}</strong><a className="wa-button" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer"><ShoppingBag size={13} /> Pesan</a></div></div></article></Reveal>; })}</div></div></section></>; }
