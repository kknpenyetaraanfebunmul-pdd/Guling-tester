import { useEffect, useState } from 'react';
import { CalendarDays, FileCheck2, GalleryVerticalEnd, MessageSquare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import { listAgenda, listPengaduan, getAdminList, type SimpleItem } from '@/lib/db';
import type { Agenda, Pengaduan } from '@/lib/types';

export default function Beranda() {
  const [agendas, setAgendas] = useState<Agenda[]>([]);
  const [pengaduan, setPengaduan] = useState<Pengaduan[]>([]);
  const [docs, setDocs] = useState<SimpleItem[]>([]);
  const [galleries, setGalleries] = useState<SimpleItem[]>([]);

  useEffect(() => {
    // Tarik data asli dari db.ts (localStorage)
    listAgenda().then((data) => setAgendas(data.filter((a) => a.status === 'Tampil')));
    listPengaduan().then(setPengaduan);
    
    // Ambil data statis dari localStorage (jika admin pernah nambah, ambil dari situ)
    const savedDocs = getAdminList('transparansi', []);
    const savedGallery = getAdminList('galeri', []);
    setDocs(savedDocs);
    setGalleries(savedGallery);
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : 'Selamat sore';
  
  const newComplaints = pengaduan.filter((p) => p.status === 'Baru').length;

  return (
    <>
      <div className="admin-heading">
        <div>
          <span className="eyebrow">{new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase()}</span>
          <h1>{greeting}, Admin.</h1>
          <p>Berikut ringkasan aktivitas Kelurahan Gunung Lingai hari ini.</p>
        </div>
      </div>

      <div className="admin-stats">
        <StatCard label="Dokumen terbit" value={String(docs.length || 0)} icon={FileCheck2} tone="green" />
        <StatCard label="Agenda aktif" value={String(agendas.length || 0)} icon={CalendarDays} tone="blue" />
        <StatCard label="Pengaduan baru" value={String(newComplaints || 0)} icon={MessageSquare} tone="red" />
        <StatCard label="Foto galeri" value={String(galleries.length || 0)} icon={GalleryVerticalEnd} tone="orange" />
      </div>

      <div className="admin-panels">
        <section className="admin-panel">
          <div className="panel-heading">
            <h2>Agenda Mendatang</h2>
            <Link to="/admin/agenda">Lihat semua <ArrowRight size={13} /></Link>
          </div>
          <div className="panel-body compact-list">
            {agendas.slice(0, 3).map((agenda) => (
              <div className="compact-row" key={agenda.id}>
                <div>
                  <strong>{agenda.title}</strong>
                  <small>{new Date(agenda.start).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} · {agenda.location}</small>
                </div>
                <StatusBadge status={agenda.status} />
              </div>
            ))}
            {agendas.length === 0 && <p className="muted">Belum ada agenda.</p>}
          </div>
        </section>

        <section className="admin-panel">
          <div className="panel-heading">
            <h2>Pengaduan Terbaru</h2>
            <Link to="/admin/pengaduan">Kelola <ArrowRight size={13} /></Link>
          </div>
          <div className="panel-body compact-list">
            {pengaduan.slice(0, 3).map((item) => (
              <div className="compact-row" key={item.id}>
                <div>
                  <strong>{item.message}</strong>
                  <small>{new Date(item.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</small>
                </div>
                <StatusBadge status={item.status} />
              </div>
            ))}
            {pengaduan.length === 0 && <p className="muted">Belum ada pengaduan.</p>}
          </div>
        </section>
      </div>
    </>
  );
}