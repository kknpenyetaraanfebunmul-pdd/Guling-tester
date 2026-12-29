import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface ModalProps { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean; }
export default function Modal({ title, onClose, children, wide = false }: ModalProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); }; document.addEventListener('keydown', onKey); return () => document.removeEventListener('keydown', onKey); }, [onClose]);
  // Fokus hanya sekali saat dibuka, supaya tidak merebut kursor ketika mengetik.
  useEffect(() => { ref.current?.focus(); }, []);
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><div className={`modal ${wide ? 'modal-wide' : ''}`} role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex={-1} ref={ref}><div className="modal-heading"><h2 id="modal-title">{title}</h2><button className="close-x" onClick={onClose} aria-label="Tutup"><X size={20} /></button></div>{children}</div></div>;
}
