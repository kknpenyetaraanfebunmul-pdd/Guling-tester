import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { CalendarDays, ChevronDown, FileCheck2, FileText, Globe, LayoutDashboard, Leaf, LogOut, Menu, Moon, Search, Settings, Sun, Users, X, Store } from 'lucide-react';
import { getAuthUser, logout } from '@/lib/auth';
import { getInitialTheme, setTheme, type Theme } from '@/lib/theme';

const links = [
  { to: '/admin', label: 'Beranda', icon: LayoutDashboard, end: true },
  { to: '/admin/profil', label: 'Profil Kelurahan', icon: Users },
  { to: '/admin/agenda', label: 'Berita', icon: CalendarDays },
  { to: '/admin/transparansi', label: 'PPID', icon: FileText },
  { to: '/admin/sk-mou', label: 'SK & MOU', icon: FileCheck2 },
  { to: '/admin/umkm', label: 'Katalog UMKM', icon: Store },
  { to: '/admin/pengaturan', label: 'Kontak', icon: Settings },
  { to: '/admin/website', label: 'Pengaturan Website', icon: Globe },
];
export default function AdminLayout() {
  const navigate = useNavigate(); const user = getAuthUser(); const [open, setOpen] = useState(false); const [theme, setThemeState] = useState<Theme>(() => getInitialTheme());
  useEffect(() => setTheme(theme), [theme]);
  const signOut = () => { logout(); navigate('/admin/login'); };
  return <div className="admin-shell"><div className={`admin-overlay ${open ? 'show' : ''}`} onClick={() => setOpen(false)} /><aside className={`admin-sidebar ${open ? 'open' : ''}`}><div className="admin-brand"><span className="brand-mark"><Leaf size={18} /></span><span><strong>Admin Desa</strong><small>Gunung Lingai</small></span><button className="sidebar-close icon-button" onClick={() => setOpen(false)} aria-label="Tutup menu"><X size={19} /></button></div><nav className="admin-nav">{links.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}><Icon size={18} />{label}</NavLink>)}</nav><div className="sidebar-footer"><Link to="/" target="_blank"><span>↗</span> Lihat Website</Link><button onClick={signOut}><LogOut size={17} /> Keluar</button></div></aside><div className="admin-main"><header className="admin-topbar"><button className="admin-hamburger icon-button" onClick={() => setOpen(true)} aria-label="Buka menu"><Menu /></button><div className="admin-search"><Search size={17} /><input placeholder="Cari menu atau data..." aria-label="Cari menu atau data" onChange={(e) => { const q = e.target.value.trim(); if (q) { window.location.href = `/admin/${q}` } }} /></div><div className="admin-top-actions"><button className="theme-button" onClick={() => setThemeState(theme === 'light' ? 'dark' : 'light')} aria-label="Ganti tema">{theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}</button><div className="admin-user"><span className="avatar">{user?.name?.slice(0, 1).toUpperCase() || 'A'}</span><span><strong>{user?.name || 'Admin Desa'}</strong><small>Administrator</small></span><ChevronDown size={15} /></div></div></header><div className="admin-content"><Outlet /></div></div></div>;
}
