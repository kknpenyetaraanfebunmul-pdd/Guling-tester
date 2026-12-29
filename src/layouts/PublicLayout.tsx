import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { getInitialTheme, setTheme, type Theme } from '@/lib/theme';
import BrandMark from '@/components/BrandMark';
import { getFooterLinks, getKontak, getWeb } from '@/lib/content';
import AnimatedOutlet from '@/components/AnimatedOutlet';

const sections = [
  ['/', 'Beranda'],
  ['/profil', 'Profil Kelurahan'],
  ['/berita', 'Berita'],
  ['/ppid', 'PPID'],
  ['/sk-mou', 'SK & MOU'],
  ['/umkm', 'Katalog UMKM'],
  ['/kontak', 'Kontak']
];

export default function PublicLayout() {
  const { pathname } = useLocation();
  const [theme, setThemeState] = useState<Theme>(() => getInitialTheme());
  const [drawer, setDrawer] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  const cfg = getKontak();
  const web = getWeb();
  const links1 = getFooterLinks(1);
  const links2 = getFooterLinks(2);
  
  useEffect(() => {
    document.title = cfg.judul;
    setTheme(theme);
  }, [theme, cfg.judul]);
  
  const toggle = () => setThemeState(theme === 'light' ? 'dark' : 'light');
  
  return (
    <div className="public-shell">
      <header className="public-header liquid-panel">
        <Link to="/" className="brand">
          <BrandMark logo={web.logo} />
          <span>
            <strong>{web.brandName}</strong>
            <small>{web.brandSub}</small>
          </span>
        </Link>
        
        <nav className="desktop-nav" aria-label="Navigasi utama">
          {sections.map(([to, label]) => (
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
          <button className="mobile-menu-button" onClick={() => setDrawer((v) => !v)} aria-label="Buka menu">
            {drawer ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
      
      {drawer && (
        <>
          <div
            onClick={() => setDrawer(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 39, background: 'rgba(0,0,0,0.18)' }}
          />
          <div
            style={{
              position: 'fixed',
              top: '108px',
              right: '16px',
              width: '220px',
              padding: '10px',
              borderRadius: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              animation: 'dropDown 0.18s ease-out',
              zIndex: 40,
            }}
            className="liquid-panel"
          >
            {sections.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setDrawer(false)}
                className={({ isActive }) => (isActive ? 'pill-button active' : 'pill-button')}
                style={{ width: '100%', justifyContent: 'flex-start', padding: '8px 12px', fontSize: '13px' }}
              >
                {label}
              </NavLink>
            ))}
          </div>
        </>
      )}
      
      <main>
        <AnimatedOutlet />
      </main>

      <footer
        style={{
          borderTop: '1px solid var(--border)',
          background: 'var(--surface)',
          marginTop: '48px',
          padding: '48px 0 28px',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '28px',
              marginBottom: '28px',
            }}
          >
            <div>
              <div className="brand" style={{ marginBottom: '10px' }}>
                <BrandMark logo={web.logo} />
                <span>
                  <strong>{web.brandName}</strong>
                  <small>{web.brandSub}</small>
                </span>
              </div>
              <p className="muted" style={{ fontSize: '13px', lineHeight: 1.6 }}>
                {web.footerDesc}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
              <span className="eyebrow">{web.footerCol1}</span>
              {links1.map((l) => <Link key={l.id} to={l.to}>{l.label}</Link>)}
</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
              <span className="eyebrow">{web.footerCol2}</span>
              {links2.map((l) => <Link key={l.id} to={l.to}>{l.label}</Link>)}
              <span className="muted">{web.footerAlamat}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              <span className="eyebrow">PENGEMBANG</span>
              <p className="muted" style={{ fontSize: '13px' }}>
                Website ini dibuat dan dikembangkan oleh <strong>KKN 53</strong>.
              </p>
              <a
                href="https://kkn53.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="pill-button active"
                style={{ alignSelf: 'flex-start' }}
              >
                Website KKN 53 →
              </a>
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid var(--border)',
              paddingTop: '18px',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              fontSize: '12px',
              color: 'var(--text-muted)',
            }}
          >
            <span>{web.copyright} • Dibuat oleh KKN 53</span>
            <span>{web.footerRight}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}