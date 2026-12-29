import { getSkmouPage } from '@/lib/content';
import { useState } from 'react';
import { Download, Eye, EyeOff, FileText, ShieldCheck } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { getAdminList } from '@/lib/db';
import { toDownloadUrl, toPreviewUrl } from '@/lib/media';
import { documents } from '@/lib/mockData';
import type { Dokumen } from '@/lib/types';

const skCategories = ['Semua', 'BUMRT', 'Kampung Mandiri', 'UP2K', 'Poktan', 'Bank Sampah'] as const;

type SkDoc = Dokumen & { url?: string };

export default function SkMou() {
  const page = getSkmouPage();
  const [skFilter, setSkFilter] = useState<string>('Semua');
  const [previewId, setPreviewId] = useState<string | null>(null);

  const toDoc = (d: { id: string; title: string; subtitle: string; meta: string; visible: boolean }, kind: 'MoU' | 'SK'): SkDoc => {
    const isUrl = d.meta.startsWith('http');
    return { id: d.id, title: d.title, year: 2026, type: d.subtitle || kind, category: kind, subCategory: d.subtitle || (kind === 'SK' ? 'BUMRT' : 'MOU'), size: isUrl ? 'Dokumen' : d.meta || 'PDF', url: isUrl ? d.meta : undefined, visible: d.visible };
  };
  // Data lama yang masih tergabung di 'sk-mou' dipisah sesuai kategorinya.
  const legacy = getAdminList('sk-mou', []).filter((d) => d.visible);
  const hasNew = localStorage.getItem('desa-admin-mou') !== null || localStorage.getItem('desa-admin-sk') !== null;
  const mouSaved = getAdminList('mou', []);
  const skSaved = getAdminList('sk', []);
  const fromLegacy = !hasNew && legacy.length > 0;
  const sourceDocs: SkDoc[] = hasNew || fromLegacy
    ? [
        ...(fromLegacy ? legacy.filter((d) => d.subtitle?.toUpperCase().includes('MOU')) : mouSaved.filter((d) => d.visible)).map((d) => toDoc(d, 'MoU')),
        ...(fromLegacy ? legacy.filter((d) => !d.subtitle?.toUpperCase().includes('MOU')) : skSaved.filter((d) => d.visible)).map((d) => toDoc(d, 'SK')),
      ]
    : documents.filter((d) => d.visible);

  const mouDocs = sourceDocs.filter((d) => d.category === 'MoU');
  const skDocs = sourceDocs.filter(
    (d) =>
      (d.category === 'SK' || d.category === 'AD_ART') &&
      (skFilter === 'Semua' || (d.subCategory ?? '').includes(skFilter))
  );

  const renderDocRow = (doc: SkDoc, isMou = false) => {
    const isOpen = previewId === doc.id;
    const previewUrl = toPreviewUrl(doc.url || doc.size);
    const downloadUrl = toDownloadUrl(doc.url || doc.size);
    return (
      <div key={doc.id} className="doc-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div>
            <strong style={{ display: 'block' }}>{doc.title}</strong>
            <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>
              {doc.subCategory ?? doc.type} • {doc.year} • {doc.size.startsWith('http') ? 'Dokumen PDF' : doc.size}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={isOpen ? 'pill-button active' : 'pill-button'}
              onClick={() => setPreviewId(isOpen ? null : doc.id)}
            >
              {isOpen ? <EyeOff size={14} /> : <Eye size={14} />}
              {isOpen ? 'Tutup Pratinjau' : 'Pratinjau'}
            </button>
            {downloadUrl ? (
              <a className="pill-button active" href={downloadUrl} target="_blank" rel="noreferrer">
                {isMou ? <ShieldCheck size={14} /> : <FileText size={14} />}
                Unduh <Download size={14} />
              </a>
            ) : (
              <button type="button" className="pill-button active" disabled title="Link dokumen belum diisi di Admin Dashboard">
                {isMou ? <ShieldCheck size={14} /> : <FileText size={14} />}
                Unduh <Download size={14} />
              </button>
            )}
          </div>
        </div>
        {isOpen && (
          <div
            style={{
              marginTop: '14px',
              padding: '14px',
              borderRadius: '12px',
              border: '1px dashed var(--border)',
              background: 'var(--bg)',
            }}
          >
            <span className="eyebrow" style={{ display: 'block', marginBottom: '8px' }}>PRATINJAU DOKUMEN</span>
            {previewUrl ? (
              <div className="pdf-frame" style={{ maxWidth: '720px', margin: '0 auto', borderRadius: '10px', background: '#fff' }}>
                <iframe
                  title={doc.title}
                  src={previewUrl}
                  allow="autoplay"
                />
              </div>
            ) : (
              <p style={{ marginTop: '6px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Pratinjau belum tersedia untuk <strong>{doc.title}</strong> ({doc.size}). Tambahkan link Google Drive atau URL PDF di Admin Dashboard.
              </p>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="page-stack">
      <Reveal>
        <section className="page-hero liquid-panel">
          <span className="eyebrow">{page.heroEyebrow}</span>
          <h1>{page.heroTitle}</h1>
          <p>{page.heroDesc}</p>
        </section>
      </Reveal>

      <Reveal>
        <section className="content-card liquid-panel">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{page.mouEyebrow}</span>
              <h2>{page.mouTitle}</h2>
            </div>
          </div>
          <div className="doc-list">{mouDocs.map((d) => renderDocRow(d, true))}</div>
        </section>
      </Reveal>

      <Reveal>
        <section className="content-card liquid-panel">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{page.skEyebrow}</span>
              <h2>{page.skTitle}</h2>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
            {skCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={skFilter === cat ? 'pill-button active' : 'pill-button'}
                onClick={() => setSkFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="doc-list">{skDocs.map((d) => renderDocRow(d, false))}</div>
        </section>
      </Reveal>
    </div>
  );
}
