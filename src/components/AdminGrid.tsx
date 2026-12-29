import { Children, isValidElement, type ReactElement, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';

interface TileProps { id: string; title: string; desc: string; children: ReactNode }
export function Tile({ children }: TileProps) { return <>{children}</>; }

// Menu kotak-kotak: satu kartu dibuka sebagai halaman edit tersendiri (tombol Back browser juga berfungsi).
export default function AdminGrid({ children }: { children: ReactNode }) {
  const [params, setParams] = useSearchParams();
  const tiles = Children.toArray(children).filter(isValidElement) as ReactElement<TileProps>[];
  const active = tiles.find((t) => t.props.id === params.get('bagian'));
  const open = (id: string | null) => { setParams(id ? { bagian: id } : {}); window.scrollTo(0, 0); };
  if (active) return (
    <div className="admin-sub" key={active.props.id}>
      <button type="button" className="outline-button admin-back" onClick={() => open(null)}><ArrowLeft size={15} /> Kembali</button>
      <h2 className="admin-sub-title">{active.props.title}</h2>
      <p className="admin-sub-desc">{active.props.desc}</p>
      {active}
    </div>
  );
  return (
    <>
    <p className="admin-help">Pilih salah satu kotak untuk mulai mengedit. Setelah mengubah isi, klik tombol Simpan atau Tambah di dalamnya, lalu klik Kembali.</p>
    <div className="admin-grid">
      {tiles.map((t) => (
        <button type="button" key={t.props.id} className="admin-tile" onClick={() => open(t.props.id)}>
          <span><strong>{t.props.title}</strong><small>{t.props.desc}</small></span>
          <ChevronRight size={18} />
        </button>
      ))}
    </div>
    </>
  );
}
