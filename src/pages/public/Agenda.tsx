import { getBeritaPage } from '@/lib/content';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Search } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { getBerita } from '@/lib/db';

export default function Agenda() {
  const page = getBeritaPage();
  const [query, setQuery] = useState('');
  const agendaItems = getBerita();

  const filtered = agendaItems.filter(
    (item) =>
      !query.trim() ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      (item.summary?.toLowerCase() ?? '').includes(query.toLowerCase())
  );

  return (
    <div className="page-stack">
      <Reveal>
        <section className="page-hero liquid-panel">
          <span className="eyebrow">{page.heroEyebrow}</span>
          <h1>{page.heroTitle}</h1>
          <p>{page.heroDesc}</p>
          <div className="hero-search" style={{ marginTop: '10px', maxWidth: '420px' }}>
            <Search size={16} />
            <input
              type="text"
              placeholder="Cari berita..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filtered.map((item) => (
            <Link
              key={item.id}
              to={`/berita/${item.id}`}
              className="umkm-card"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(200px, 260px) 1fr',
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'relative', minHeight: '170px' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  loading="lazy"
                />
                <span
                  className="badge"
                  style={{ position: 'absolute', top: '10px', left: '10px', background: 'var(--primary-2)', color: '#fff' }}
                >
                  {item.category}
                </span>
              </div>
              <div className="umkm-body" style={{ justifyContent: 'space-between' }}>
                <div>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={13} /> {item.date} • {item.category}
                  </span>
                  <h2 style={{ fontSize: '1.15rem', margin: '6px 0 8px' }}>{item.title}</h2>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{item.summary}</p>
                </div>
                <div style={{ marginTop: '10px' }}>
                  <span className="text-link" style={{ fontSize: '13px' }}>
                    Baca Selengkapnya <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </section>
      </Reveal>
    </div>
  );
}
