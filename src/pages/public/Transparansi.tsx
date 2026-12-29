import { getPpidPage } from '@/lib/content';
import { useState } from 'react';
import { Download, Eye, EyeOff, FileText, ShieldCheck } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { getAdminList } from '@/lib/db';
import { toDownloadUrl, toPreviewUrl } from '@/lib/media';
import { documents } from '@/lib/mockData';
import type { Dokumen } from '@/lib/types';

type PpDoc = Dokumen & { url?: string };

export default function Transparansi() {
  const page = getPpidPage();
  const [previewId, setPreviewId] = useState<string | null>(null);
  const saved = getAdminList('transparansi', []);
  const hasSaved = localStorage.getItem('desa-admin-transparansi') !== null;
  const ppidDocs: PpDoc[] = saved.length > 0 || hasSaved
    ? saved.filter((d) => d.visible).map((d) => {
        const isUrl = d.meta.startsWith('http');
        return {
          id: d.id,
          title: d.title,
          type: d.subtitle || 'PPID',
          year: 2026,
          size: isUrl ? 'Dokumen' : d.meta || 'PDF',
          category: 'PPID' as const,
          url: isUrl ? d.meta : undefined,
          visible: true,
        };
      })
    : documents.filter((d) => d.visible && (d.category === 'PPID' || d.category === 'Maklumat'));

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
              <span className="eyebrow">{page.docEyebrow}</span>
              <h2>{page.docTitle}</h2>
            </div>
          </div>
          <div className="doc-list">
            {ppidDocs.map((doc) => {
              const isOpen = previewId === doc.id;
              const previewUrl = toPreviewUrl(doc.url || doc.size);
              const downloadUrl = toDownloadUrl(doc.url || doc.size);
              return (
                <div key={doc.id} className="doc-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <div>
                      <strong style={{ display: 'block' }}>{doc.title}</strong>
                      <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>
                        {doc.type} • Tahun {doc.year} • {doc.size.startsWith('http') ? 'Dokumen PDF' : doc.size}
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
                          {doc.category === 'Maklumat' ? <ShieldCheck size={14} /> : <FileText size={14} />}
                          Unduh <Download size={14} />
                        </a>
                      ) : (
                        <button type="button" className="pill-button active" disabled title="Link dokumen belum diisi di Admin Dashboard">
                          {doc.category === 'Maklumat' ? <ShieldCheck size={14} /> : <FileText size={14} />}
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
            })}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
