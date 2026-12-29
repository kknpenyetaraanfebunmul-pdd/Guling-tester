import RichText from '@/components/RichText';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, ChevronRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { getBerita } from '@/lib/db';

export default function BeritaDetail() {
  const { id } = useParams<{ id: string }>();
  const article = getBerita().find((b) => b.id === id);
  if (!article) return <Navigate to="/berita" replace />;

  return (
    <div className="page-stack">
      <Reveal>
        <nav
          aria-label="Breadcrumb"
          style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-muted)', flexWrap: 'wrap' }}
        >
          <Link to="/" className="text-link">Beranda</Link>
          <ChevronRight size={14} />
          <Link to="/berita" className="text-link">Berita</Link>
          <ChevronRight size={14} />
          <span>{article.title}</span>
        </nav>
      </Reveal>

      <Reveal>
        <article className="content-card liquid-panel" style={{ maxWidth: '860px', margin: '0 auto', width: '100%' }}>
          <span className="eyebrow">DETAIL BERITA • {article.category.toUpperCase()}</span>
          <h1 style={{ fontSize: 'clamp(24px, 4vw, 36px)', margin: '8px 0 12px', letterSpacing: '-.03em' }}>
            {article.title}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', fontSize: '13px', color: 'var(--text-muted)' }}>
            <span className="badge"><Calendar size={13} /> {article.date}</span>
            <span>Kelurahan Gunung Lingai • Samarinda</span>
          </div>

          <img
            src={article.image}
            alt={article.title}
            style={{ width: '100%', maxHeight: '420px', objectFit: 'cover', borderRadius: '16px', marginBottom: '22px' }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', lineHeight: 1.75, fontSize: '1rem' }}>
            <RichText value={article.body} />
          </div>

          <div style={{ marginTop: '28px', paddingTop: '18px', borderTop: '1px solid var(--border)' }}>
            <Link to="/berita" className="pill-button">
              <ArrowLeft size={14} /> Kembali ke Berita
            </Link>
          </div>
        </article>
      </Reveal>
    </div>
  );
}
