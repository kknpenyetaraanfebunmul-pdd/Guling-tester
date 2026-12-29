import RichEditor from '@/components/RichEditor';
import { useState } from 'react';
import { Save } from 'lucide-react';
import { getAdminSettings, saveAdminSettings } from '@/lib/db';

export interface Field { key: string; label: string; placeholder?: string; area?: boolean; rows?: number; hint?: string; rich?: boolean }

// Formulir teks tunggal yang tersimpan ke satu bagian pengaturan.
export default function SettingsForm({ section, title, fields, defaults, saveLabel = 'Simpan Perubahan' }: { section: string; title: string; fields: Field[]; defaults: Record<string, string>; saveLabel?: string }) {
  const [values, setValues] = useState<Record<string, string>>(() => getAdminSettings(section, defaults));
  const [msg, setMsg] = useState('');
  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Baca ulang dari penyimpanan, ubah hanya kolom milik formulir ini, supaya formulir lain di bagian yang sama tidak tertimpa.
    const latest = getAdminSettings(section, defaults);
    const own = Object.fromEntries(fields.map((f) => [f.key, values[f.key] ?? '']));
    saveAdminSettings(section, { ...latest, ...own });
    setMsg('Tersimpan. Buka website untuk melihat hasilnya.');
    window.setTimeout(() => setMsg(''), 3500);
  };
  return (
    <section className="admin-panel" style={{ marginBottom: 20 }}>
      <div className="panel-heading"><h2>{title}</h2>{msg && <span style={{ fontSize: 12, color: 'var(--primary-2)', fontWeight: 700 }}>{msg}</span>}</div>
      <form className="form-grid" onSubmit={onSave}>
        {fields.map((f) => (
          f.rich ? <RichEditor key={f.key} label={f.label} value={values[f.key] ?? ''} onChange={(html) => setValues((prev) => ({ ...prev, [f.key]: html }))} /> :
          <label key={f.key}>{f.label}
            {f.area
              ? <textarea rows={f.rows || 3} value={values[f.key] ?? ''} placeholder={f.placeholder} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} />
              : <input type="text" value={values[f.key] ?? ''} placeholder={f.placeholder} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} />}
            {f.hint && <span style={{ fontSize: 11, fontWeight: 400, color: 'var(--text-muted)' }}>{f.hint}</span>}
          </label>
        ))}
        <button className="primary-button" type="submit" style={{ justifySelf: 'start' }}><Save size={15} /> {saveLabel}</button>
      </form>
    </section>
  );
}
