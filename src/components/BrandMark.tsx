import { Leaf } from 'lucide-react';
import { toImageUrl } from '@/lib/media';

// Logo dari link Google Drive; kalau kosong, pakai ikon daun.
export default function BrandMark({ logo }: { logo?: string }) {
  const url = toImageUrl((logo || '').trim());
  return <span className="brand-mark" style={url ? { background: 'transparent', overflow: 'hidden' } : undefined}>{url ? <img src={url} alt="Logo" referrerPolicy="no-referrer" style={{ width: '100%', height: '100%', objectFit: 'contain' }} /> : <Leaf size={18} />}</span>;
}
