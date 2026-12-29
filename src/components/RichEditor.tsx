import { useEffect, useRef } from 'react';
import { toHtml } from '@/lib/rich';

const tools: [string, string, string, string?][] = [
  ['B', 'Tebal', 'bold'], ['I', 'Miring', 'italic'], ['U', 'Garis bawah', 'underline'], ['S', 'Coret', 'strikeThrough'],
  ['Judul', 'Subjudul', 'formatBlock', 'h3'], ['Teks', 'Teks biasa', 'formatBlock', 'p'], ['• Daftar', 'Daftar poin', 'insertUnorderedList'],
  ['1. Daftar', 'Daftar nomor', 'insertOrderedList'], ['❝ Kutipan', 'Kutipan', 'formatBlock', 'blockquote'], ['Link', 'Tambah link', 'createLink'],
  ['Hapus format', 'Hapus format', 'removeFormat'], ['↶', 'Urungkan', 'undo'], ['↷', 'Ulangi', 'redo'],
];

export default function RichEditor({ label, value, onChange }: { label: string; value: string; onChange: (html: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef<string | null>(null);
  // Isi editor hanya diganti saat nilai berubah dari luar, supaya kursor tidak loncat saat mengetik.
  useEffect(() => {
    if (ref.current && value !== last.current) { ref.current.innerHTML = toHtml(value); last.current = value; }
  }, [value]);
  const emit = () => { const html = ref.current?.innerHTML || ''; last.current = html; onChange(html); };
  const run = (command: string, arg?: string) => {
    ref.current?.focus();
    if (command === 'createLink') {
      const url = window.prompt('Tempel alamat link (https://...)');
      if (!url) return;
      document.execCommand(command, false, url);
    } else document.execCommand(command, false, arg);
    emit();
  };
  return (
    <div className="rich-field">
      <span className="rich-label">{label}</span>
      <div className="rich-toolbar" role="toolbar" aria-label={`Format ${label}`}>
        {tools.map(([text, title, command, arg]) => (
          <button key={title} type="button" title={title} aria-label={title} className={`rich-tool tool-${command}`} onMouseDown={(e) => e.preventDefault()} onClick={() => run(command, arg)}>{text}</button>
        ))}
      </div>
      <div ref={ref} className="rich-area rich-text" contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label={label} onInput={emit}
        onPaste={(e) => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); }} />
    </div>
  );
}
