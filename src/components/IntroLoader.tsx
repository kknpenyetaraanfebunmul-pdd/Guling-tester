import { useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';

export default function IntroLoader() {
  const [visible, setVisible] = useState(() => !sessionStorage.getItem('desa-loader-seen'));
  useEffect(() => { if (!visible) return undefined; const started = Date.now(); const hide = () => { sessionStorage.setItem('desa-loader-seen', '1'); setVisible(false); }; const timer = window.setTimeout(hide, Math.min(4000, Math.max(1800, 1800 - (Date.now() - started)))); window.addEventListener('pointerdown', hide, { once: true }); return () => { window.clearTimeout(timer); window.removeEventListener('pointerdown', hide); }; }, [visible]);
  if (!visible) return null;
  return <div className="intro-loader" role="status" aria-label="Memuat halaman"><div className="loader-mark"><Leaf size={28} /><span>Kelurahan Gunung Lingai</span></div><div className="loader-progress"><span /></div></div>;
}
