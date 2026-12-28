import { Clock3, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { getKontak, mapsEmbed } from '@/lib/content';


export default function Kontak() {
  const cfg = getKontak();
  const mapEmbedUrl = mapsEmbed(cfg.petaQuery);
  const mapDirectUrl = /^https?:\/\//i.test(cfg.mapsLink.trim()) ? cfg.mapsLink.trim() : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cfg.petaQuery)}`;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{cfg.heroEyebrow}</span>
          <h1>{cfg.heroTitle}</h1>
          <p>{cfg.heroDesc}</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <article className="content-card">
                <div className="contact-list">
                  <div className="contact-item">
                    <MapPin />
                    <div>
                      <strong>Alamat kantor</strong>
                      <span>{cfg.alamat}</span>
                    </div>
                  </div>
                  <div className="contact-item">
                    <Phone />
                    <div>
                      <strong>Telepon</strong>
                      <span>{cfg.telepon}</span>
                    </div>
                  </div>
                  <div className="contact-item">
                    <MessageCircle />
                    <div>
                      <strong>WhatsApp</strong>
                      <span>{cfg.whatsapp}</span>
                    </div>
                  </div>
                  <div className="contact-item">
                    <Mail />
                    <div>
                      <strong>Email</strong>
                      <span>{cfg.email}</span>
                    </div>
                  </div>
                  <div className="contact-item">
                    <Clock3 />
                    <div>
                      <strong>Jam pelayanan</strong>
                      <span>{cfg.jam}</span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
            <Reveal delay={80}>
              <div className="content-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>{cfg.mapJudul}</strong>
                  <a className="pill-button" href={mapDirectUrl} target="_blank" rel="noreferrer">
                    <ExternalLink size={14} /> Buka Maps
                  </a>
                </div>
                <div style={{ borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--border)', height: '320px' }}>
                  <iframe
                    title="Peta Kantor Kelurahan Gunung Lingai Samarinda"
                    src={mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
