import RichText from '@/components/RichText';
import { useEffect, useState } from 'react';
import { ExternalLink, MapPin, MessageCircle, ShieldCheck, X } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { mapsEmbed , getUmkmPage } from '@/lib/content';
import { getUmkmDokumentasi, getUmkmProduk, getUmkmRt, normalizeRt } from '@/lib/db';
import { toImageUrl } from '@/lib/media';
import type { UmkmDokumentasiItem } from '@/lib/types';

function formatWaNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  return digits.startsWith('0') ? `62${digits.slice(1)}` : digits.startsWith('62') ? digits : `62${digits}`;
}


export default function Umkm() {
  const page = getUmkmPage();
  const [rtFilter, setRtFilter] = useState<string>('Semua');
  const [selectedDok, setSelectedDok] = useState<UmkmDokumentasiItem | null>(null);

  const rtItems = getUmkmRt().filter((r) => r.visible);
  const produkItems = getUmkmProduk().filter((p) => p.visible);
  const dokItems = getUmkmDokumentasi().filter((d) => d.visible);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDok(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const selectedRtData = rtItems.find((r) => normalizeRt(r.rt) === normalizeRt(rtFilter));
  const filteredProduk =
    rtFilter === 'Semua'
      ? produkItems
      : produkItems.filter((p) => normalizeRt(p.rt) === normalizeRt(rtFilter));

  const groupedRtNames = Array.from(new Set(filteredProduk.map((p) => normalizeRt(p.rt)))).sort();

  const renderProdukCard = (item: (typeof produkItems)[number]) => {
    const rtInfo = rtItems.find((r) => normalizeRt(r.rt) === normalizeRt(item.rt));
    const pjName = item.penanggungJawab || rtInfo?.penanggungJawab || '';
    const waNumber = formatWaNumber(item.noWa || rtInfo?.noWa || '');

    return (
      <article key={item.id} className="umkm-card">
        <img src={toImageUrl(item.foto) || 'https://picsum.photos/seed/umkm/600/440'} alt={item.judul} loading="lazy" referrerPolicy="no-referrer" />
        <div className="umkm-body">
          <h3>{item.judul}</h3>
          <p>{item.deskripsi}</p>
          {item.nib && (
            <p style={{ fontSize: '0.82rem', opacity: 0.85 }}>
              <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: 'text-bottom' }} /> {item.nib}
            </p>
          )}
          {item.catatan && (
            <p style={{ fontSize: '0.8rem', fontStyle: 'italic', opacity: 0.8 }}>
              Catatan: {item.catatan}
            </p>
          )}
          <div className="umkm-footer">
            {pjName && <span>{pjName}</span>}
            {waNumber && (
              <a
                className="pill-button active"
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={14} /> Chat WhatsApp
              </a>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="page-stack">
      <Reveal>
        <section className="page-hero liquid-panel">
          <span className="eyebrow">{page.heroEyebrow}</span>
          <h1>{page.heroTitle}</h1>
          <p>{page.heroDesc}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
            <button
              type="button"
              className={rtFilter === 'Semua' ? 'pill-button active' : 'pill-button'}
              onClick={() => setRtFilter('Semua')}
            >
              Semua
            </button>
            {rtItems.map((r) => (
              <button
                key={r.id}
                type="button"
                className={normalizeRt(rtFilter) === normalizeRt(r.rt) ? 'pill-button active' : 'pill-button'}
                onClick={() => setRtFilter(r.rt)}
              >
                {r.rt}
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      {rtFilter !== 'Semua' && selectedRtData ? (
        <Reveal>
          <section className="content-card liquid-panel">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '24px',
                alignItems: 'stretch',
              }}
            >
              {/* Kiri: Peta Lokasi Google Maps + PJ */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div className="section-heading" style={{ marginBottom: '4px' }}>
                  <div>
                    <span className="eyebrow">PETA LOKASI GOOGLE MAPS</span>
                    <h2 style={{ fontSize: '1.35rem' }}>{selectedRtData.rt} {selectedRtData.kampung}</h2>
                    <p style={{ marginTop: '4px', fontSize: '0.88rem' }}>{selectedRtData.sektor}</p>
                  </div>
                  {selectedRtData.linkMaps && (
                    <a className="pill-button" href={selectedRtData.linkMaps} target="_blank" rel="noreferrer">
                      <ExternalLink size={14} /> Buka di Google Maps
                    </a>
                  )}
                </div>

                {mapsEmbed(selectedRtData.linkMaps, selectedRtData.namaTempat) ? (
                  <div className="map-frame" style={{ borderRadius: '16px', border: '1px solid var(--border)' }}>
                    <iframe
                      title={`Peta ${selectedRtData.rt}`}
                      src={mapsEmbed(selectedRtData.linkMaps, selectedRtData.namaTempat)}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : (
                  <div className="doc-row">
                    <span className="muted">Lokasi belum diisi</span>
                  </div>
                )}

                <div className="doc-row">
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.92rem' }}>
                      <MapPin size={14} style={{ display: 'inline', verticalAlign: 'text-bottom' }} /> Penanggung Jawab: {selectedRtData.penanggungJawab}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Kanan: Katalog Produk */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div className="section-heading" style={{ marginBottom: '4px' }}>
                  <div>
                    <span className="eyebrow">KATALOG PRODUK & KONTAK</span>
                    <h2 style={{ fontSize: '1.35rem' }}>Katalog Produk {rtFilter}</h2>
                  </div>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: filteredProduk.length === 1 ? '1fr' : 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: '16px',
                    flex: 1,
                  }}
                >
                  {filteredProduk.slice(0, 2).map(renderProdukCard)}
                </div>
              </div>
            </div>

            {filteredProduk.length > 2 && (
              <div className="card-grid" style={{ marginTop: '20px' }}>
                {filteredProduk.slice(2).map(renderProdukCard)}
              </div>
            )}
          </section>
        </Reveal>
      ) : (
        <Reveal>
          <section className="content-card liquid-panel">
            <div className="section-heading">
              <div>
                <span className="eyebrow">KATALOG PRODUK & KONTAK</span>
                <h2>Semua Katalog UMKM</h2>
              </div>
            </div>

            {groupedRtNames.map((rtName) => {
              const rtInfo = rtItems.find((r) => normalizeRt(r.rt) === rtName);
              const groupTitle = rtInfo ? `${rtInfo.rt} ${rtInfo.kampung}` : rtName;
              const groupItems = filteredProduk.filter((p) => normalizeRt(p.rt) === rtName);

              return (
                <div key={rtName} style={{ marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '12px', color: 'var(--primary-2)' }}>{groupTitle}</h3>
                  <div className="card-grid">
                    {groupItems.map(renderProdukCard)}
                  </div>
                </div>
              );
            })}
          </section>
        </Reveal>
      )}

      <Reveal>
        <section className="content-card liquid-panel">
          <div className="section-heading">
            <div>
              <span className="eyebrow">DOKUMENTASI KEGIATAN</span>
              <h2>Dokumentasi Kegiatan UMKM</h2>
            </div>
          </div>
          <div className="card-grid">
            {dokItems.map((d) => (
              <article
                key={d.id}
                className="umkm-card"
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedDok(d)}
              >
                <img src={toImageUrl(d.foto) || 'https://picsum.photos/seed/kegiatan/600/440'} alt={d.judul} loading="lazy" referrerPolicy="no-referrer" />
                <div className="umkm-body">
                  <strong>{d.judul}</strong>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{new Date(d.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  <p>{d.deskripsiSingkat}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      {selectedDok && (
        <div
          className="pop-backdrop"
          onClick={() => setSelectedDok(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            background: 'rgba(0,0,0,0.65)',
            backdropFilter: 'blur(6px)',
            display: 'grid',
            placeItems: 'center',
            padding: '20px',
          }}
        >
          <div
            className="content-card liquid-panel pop-card"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '640px', width: '100%', position: 'relative', background: 'var(--surface)' }}
          >
            <button
              type="button"
              className="close-x close-x-float"
              onClick={() => setSelectedDok(null)}
              aria-label="Tutup dokumentasi"
            >
              <X size={20} />
            </button>
            <img
              src={toImageUrl(selectedDok.foto) || 'https://picsum.photos/seed/kegiatan/600/440'}
              alt={selectedDok.judul}
              referrerPolicy="no-referrer"
              style={{ width: '100%', maxHeight: '380px', objectFit: 'cover', borderRadius: '14px', marginBottom: '12px' }}
            />
            <h3 style={{ marginBottom: '4px' }}>{selectedDok.judul}</h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '10px' }}>
              {new Date(selectedDok.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            <RichText value={selectedDok.deskripsiLengkap} />
          </div>
        </div>
      )}
    </div>
  );
}
