import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Leaf, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { getInitialTheme, setTheme, type Theme } from '@/lib/theme';
import AnimatedOutlet from '@/components/AnimatedOutlet';

// Urutan menu dirapikan
const sections = [
  ['/', 'Beranda'], 
  ['/profil', 'Profil Desa'], 
  ['/data', 'Data Desa'], 
  ['/layanan', 'Layanan'], 
  ['/transparansi', 'Transparansi'], 
  ['/agenda', 'Agenda'], 
  ['/galeri', 'Galeri'], 
  ['/umkm', 'Ekonomi & UMKM'], 
  ['/kontak', 'Kontak']
];

export default function PublicLayout() {
  const [theme, setThemeState] = useState<Theme>(() => getInitialTheme());
  const [drawer, setDrawer] = useState(false);
  
  useEffect(() => setTheme(theme), [theme]);
  
  const toggle = () => setThemeState(theme === 'light' ? 'dark' : 'light');
  
  return (
    <div className="public-shell">
      <header className="public-header liquid-panel">
        <Link to="/" className="brand">
          <span className="brand-mark"><Leaf size={18} /></span>
          <span>
            <strong>Kelurahan Gunung Lingai</strong>
            <small>Ruang tumbuh bersama</small>
          </span>
        </Link>
        
        <nav className="desktop-nav" aria-label="Navigasi utama">
          {/* Ubah slice(0, 8) agar 8 menu tampil di desktop, menyisakan 'Kontak' untuk tombol Hubungi */}
          {sections.slice(0, 8).map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="header-contact" to="/kontak"><Phone size={16} /> Hubungi</Link>
          <button className="theme-button" onClick={toggle} aria-label="Ganti tema">
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button className="mobile-menu-button" onClick={() => setDrawer(true)} aria-label="Buka menu"><Menu /></button>
        </div>
      </header>
      
      {drawer && (
        <div className="drawer-backdrop" onClick={() => setDrawer(false)}>
          <aside className="public-drawer" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-heading">
              <span className="eyebrow">MENU DESA</span>
              <button className="icon-button" onClick={() => setDrawer(false)} aria-label="Tutup menu"><X /></button>
            </div>
            {sections.map(([to, label]) => (
              <Link key={to} to={to} onClick={() => setDrawer(false)}>{label}</Link>
            ))}
            <button className="drawer-theme" onClick={toggle}>
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />} Gunakan tema {theme === 'light' ? 'gelap' : 'terang'}
            </button>
          </aside>
        </div>
      )}
      
      <main>
        <AnimatedOutlet />
      </main>
      
      <nav className="mobile-bottom-nav" aria-label="Navigasi cepat">
        <NavLink to="/" end><span>⌂</span>Beranda</NavLink>
        <NavLink to="/layanan"><span>＋</span>Layanan</NavLink>
        <NavLink to="/agenda"><span>◷</span>Agenda</NavLink>
        <NavLink to="/kontak"><span>⌖</span>Kontak</NavLink>
        <button onClick={() => setDrawer(true)}><Menu size={17} />Menu</button>
      </nav>
    </div>
  );
}