import { useState } from 'react';
import Reveal from '@/components/Reveal';
import { addPengaduan } from '@/lib/db';
import { CheckCircle2 } from 'lucide-react';

const services = [['Surat Keterangan Domisili','KTP dan KK','1–2 hari kerja'],['Surat Keterangan Tidak Mampu','KTP, KK, dan surat pengantar RT','2–3 hari kerja'],['Surat Keterangan Usaha','KTP, KK, dan foto tempat usaha','1–2 hari kerja'],['Surat Pengantar','KTP dan dokumen tujuan','1 hari kerja']];

export default function Layanan() { 
  const [message,setMessage] = useState(''); 
  const [contact,setContact] = useState(''); 
  const [error,setError] = useState(''); 
  const [sent,setSent] = useState(false); 

  const submit = async (event: React.FormEvent<HTMLFormElement>) => { 
    event.preventDefault(); 
    
    // CEK HONEYPOT (Anti-Robot)
    const form = event.currentTarget;
    const honeypot = (form.elements.namedItem('website') as HTMLInputElement)?.value;
    if (honeypot) {
      setSent(true); // Pura-pura sukses agar robot tidak sadar diblokir
      return;
    }

    if (message.length < 10 || message.length > 2000) { 
      setError('Isi pengaduan harus berisi 10 sampai 2000 karakter.'); 
      return; 
    } 
    if (!contact.trim()) { 
      setError('Kontak wajib diisi agar kami dapat menghubungi Anda.'); 
      return; 
    } 
    
    await addPengaduan(message, contact); 
    setError(''); 
    setSent(true); 
  }; 

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">UNTUK WARGA</span>
          <h1>Layanan Desa</h1>
          <p>Temukan kebutuhan administrasi Anda dan ikuti langkahnya dengan jelas.</p>
        </div>
      </section>
      
      <section className="section">
        <div className="container">
          <div className="service-list">
            {services.map(([title, requirement, time], index) => (
              <Reveal key={title} delay={index * 80}>
                <article className="service-card">
                  <h2>{title}</h2>
                  <div className="service-meta">
                    <span>Waktu: {time}</span>
                    <span>Online & loket</span>
                  </div>
                  <p className="muted">Persyaratan: {requirement}</p>
                  <ul>
                    <li>Siapkan dokumen asli dan salinan.</li>
                    <li>Isi formulir sesuai data yang benar.</li>
                    <li>Ambil surat setelah mendapat kabar.</li>
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
          
          <Reveal>
            <article className="content-card complaint-box" id="pengaduan">
            <span className="eyebrow">RUANG ASPIRASI</span>
            <h2 style={{ marginTop: 8 }}>Sampaikan aspirasi atau keluhan</h2>
            <p style={{ marginBottom: 22 }}>Ceritakan hal yang perlu kami ketahui. Laporan Anda akan langsung diteruskan ke Admin.</p>
            
            {sent ? (
              <div className="success-message">
                <CheckCircle2 size={18} style={{ verticalAlign: 'middle', marginRight: 8 }} />
                Terima kasih, pengaduan Anda sudah kami terima.
              </div>
            ) : (
              <form className="form-grid" onSubmit={submit}>
                <label>Isi pengaduan
                  <textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Tuliskan pengaduan Anda..." maxLength={2000} />
                </label>
                <div className="char-counter">{message.length}/2000</div>
                <label>Kontak
                  <input value={contact} onChange={(event) => setContact(event.target.value)} placeholder="Nomor telepon atau email" />
                </label>
                
                {/* Honeypot disembunyikan dengan CSS */}
                <label className="honeypot" aria-hidden="true">
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
                
                {error && <p className="error-text">{error}</p>}
                <button className="primary-button" type="submit">Kirim Pengaduan</button>
              </form>
            )}
          </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}