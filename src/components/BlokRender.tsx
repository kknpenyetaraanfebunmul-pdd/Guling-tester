import Reveal from '@/components/Reveal';
import { getBlok, youtubeEmbed } from '@/lib/blok';
import { toImageUrl } from '@/lib/media';

// Bagian tambahan yang dibuat admin, tampil di bawah isi halaman.
export default function BlokRender({ page }: { page: string }) {
  const items = getBlok(page).filter((b) => b.visible);
  return (
    <>
      {items.map((b) => {
        const img = toImageUrl(b.gambar);
        const video = b.tipe === 'video' ? youtubeEmbed(b.link) : '';
        return (
          <section key={b.id} className="section" style={{ paddingTop: 0 }}>
            <div className="container">
              {(b.eyebrow || b.title || b.desc) && (
                <div className="section-heading">
                  <div>
                    {b.eyebrow && <span className="eyebrow">{b.eyebrow}</span>}
                    {b.title && <h2>{b.title}</h2>}
                    {b.desc && <p className="muted" style={{ marginTop: 6 }}>{b.desc}</p>}
                  </div>
                </div>
              )}
              <Reveal>
                {b.tipe === 'teks' && <article className="content-card prose">{b.isi.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}</article>}
                {b.tipe === 'gambar' && img && (
                  <div className="content-card liquid-panel" style={{ padding: 16, textAlign: 'center' }}>
                    <img src={img} alt={b.title || 'Gambar'} referrerPolicy="no-referrer" loading="lazy" style={{ width: '100%', maxHeight: 560, objectFit: 'contain', borderRadius: 14 }} />
                    {b.isi && <p className="muted" style={{ marginTop: 12, fontSize: '0.9rem' }}>{b.isi}</p>}
                  </div>
                )}
                {b.tipe === 'teks-gambar' && (
                  <div className="content-grid">
                    <article className="content-card prose">{b.isi.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}</article>
                    {img && <img src={img} alt={b.title || 'Gambar'} referrerPolicy="no-referrer" loading="lazy" style={{ width: '100%', borderRadius: 14, objectFit: 'cover' }} />}
                  </div>
                )}
                {b.tipe === 'tombol' && b.link && (
                  <a className="pill-button active" href={b.link} target={/^https?:/i.test(b.link) ? '_blank' : undefined} rel="noreferrer">{b.tombolLabel || 'Buka'}</a>
                )}
                {b.tipe === 'video' && video && (
                  <div style={{ borderRadius: 14, overflow: 'hidden', aspectRatio: '16 / 9', maxWidth: 900 }}>
                    <iframe src={video} title={b.title || 'Video'} style={{ width: '100%', height: '100%', border: 0 }} allowFullScreen loading="lazy" />
                  </div>
                )}
              </Reveal>
            </div>
          </section>
        );
      })}
    </>
  );
}
