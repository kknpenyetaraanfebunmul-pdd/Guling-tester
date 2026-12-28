import { Navigate, Route, Routes } from 'react-router-dom';
import { useEffect, useState } from 'react';
import PublicLayout from '@/layouts/PublicLayout';
import AdminLayout from '@/layouts/AdminLayout';
import Home from '@/pages/public/Home';
import Profil from '@/pages/public/Profil';
import Transparansi from '@/pages/public/Transparansi';
import SkMou from '@/pages/public/SkMou';
import Agenda from '@/pages/public/Agenda';
import BeritaDetail from '@/pages/public/BeritaDetail';
import Umkm from '@/pages/public/Umkm';
import Kontak from '@/pages/public/Kontak';
import Login from '@/pages/admin/Login';
import Beranda from '@/pages/admin/Beranda';
import AgendaAdmin from '@/pages/admin/Agenda';
import Placeholder from '@/pages/admin/Placeholder';
import ProfilAdmin from '@/pages/admin/ProfilAdmin';
import SkMouAdmin from '@/pages/admin/SkMouAdmin';
import WebsiteAdmin from '@/pages/admin/WebsiteAdmin';
import KontakAdmin from '@/pages/admin/KontakAdmin';
import KatalogUmkmAdmin from '@/pages/admin/KatalogUmkm';
import { getAuthUser, onAuthChange } from '@/lib/auth';

function AdminGuard() { const [user,setUser] = useState(() => getAuthUser()); useEffect(() => onAuthChange(setUser), []); return user ? <AdminLayout /> : <Navigate to="/admin/login" replace />; }
export default function App() { return <Routes><Route element={<PublicLayout />}><Route path="/" element={<Home />} /><Route path="/profil" element={<Profil />} /><Route path="/ppid" element={<Transparansi />} /><Route path="/sk-mou" element={<SkMou />} /><Route path="/berita" element={<Agenda />} /><Route path="/berita/:id" element={<BeritaDetail />} /><Route path="/umkm" element={<Umkm />} /><Route path="/kontak" element={<Kontak />} /></Route><Route path="/admin/login" element={<Login />} /><Route path="/admin" element={<AdminGuard />}><Route index element={<Beranda />} /><Route path="agenda" element={<AgendaAdmin />} /><Route path="profil" element={<ProfilAdmin />} /><Route path="transparansi" element={<Placeholder />} /><Route path="sk-mou" element={<SkMouAdmin />} /><Route path="mou" element={<Navigate to="/admin/sk-mou" replace />} /><Route path="sk" element={<Navigate to="/admin/sk-mou" replace />} /><Route path="umkm" element={<KatalogUmkmAdmin />} /><Route path="pengaturan" element={<KontakAdmin />} /><Route path="website" element={<WebsiteAdmin />} /></Route><Route path="*" element={<Navigate to="/" replace />} /></Routes>; }
