import { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { listAgenda } from '@/lib/db';
import type { Agenda as AgendaItem } from '@/lib/types';

const categories = ['Semua', 'Musyawarah', 'Posyandu', 'Gotong Royong', 'Adat', 'Lainnya'];

export default function Agenda() {
  const [filter, setFilter] = useState('Semua');
  const [agendas, setAgendas] = useState<AgendaItem[]>([]);

  useEffect(() => {
    listAgenda().then(setAgendas);
  }, []);

  const now = new Date();

  // Agenda yang akan datang (waktu belum lewat & status Tampil)
  const upcoming = agendas.filter(
    (item) =>
      item.status === 'Tampil' &&
      new Date(item.start) >= now &&
      (filter === 'Semua' || item.category === filter)
  );

  // Arsip (waktu sudah lewat & status Tampil)
  const past = agendas.filter(
    (item) => item.status === 'Tampil' && new Date(item.start) < now
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">KALENDER DESA</span>
          <h1>Agenda</h1>
          <p>Kegiatan yang akan datang dan arsip kegiatan Kelurahan Gunung Lingai.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Filter Kategori */}
          <div className="filter-row">
            {categories.map((item) => (
              <button
                className={`filter-button ${filter === item ? 'active' : ''}`}
                key={item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Agenda Akan Datang */}
          <div className="section-heading">
            <div>
              <span className="eyebrow">DEKAT</span>
              <h2>Akan Datang</h2>
            </div>
          </div>

          <div className="agenda-grid">
            {upcoming.map((agenda, index) => {
              const date = new Date(agenda.start);
              return (
                <Reveal key={agenda.id} delay={index * 70}>
                  <article className="agenda-card">
                    <div className="date-box">
                      <strong>{date.getDate()}</strong>
                      <span>{date.toLocaleDateString('id-ID', { month: 'short' })}</span>
                    </div>
                    <div>
                      <span className="eyebrow">{agenda.category}</span>
                      <h3>{agenda.title}</h3>
                      <p>
                        <MapPin size={13} style={{ verticalAlign: 'middle' }} /> {agenda.location}
                      </p>
                      <p style={{ marginTop: 5 }}>
                        {date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {upcoming.length === 0 && (
            <div className="empty-state">Belum ada agenda untuk kategori ini.</div>
          )}

          {/* Arsip */}
          <div className="section-heading" style={{ marginTop: 64 }}>
            <div>
              <span className="eyebrow">CATATAN</span>
              <h2>Arsip</h2>
            </div>
          </div>

          <div className="agenda-grid">
            {past.map((agenda, index) => (
              <Reveal key={agenda.id} delay={index * 70}>
                <article className="agenda-card">
                  <div className="date-box">
                    <strong>—</strong>
                    <span>Arsip</span>
                  </div>
                  <div>
                    <span className="eyebrow">{agenda.category}</span>
                    <h3>{agenda.title}</h3>
                    <p>{agenda.location}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {past.length === 0 && (
            <div className="empty-state">Belum ada agenda arsip.</div>
          )}
        </div>
      </section>
    </>
  );
}