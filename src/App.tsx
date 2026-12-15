import { Navigate, Route, Routes } from 'react-router-dom';
import { useEffect, useState } from 'react';
import PublicLayout from '@/layouts/PublicLayout';
import AdminLayout from '@/layouts/AdminLayout';
import Home from '@/pages/public/Home';
import Profil from '@/pages/public/Profil';
import Data from '@/pages/public/Data';
import Transparansi from '@/pages/public/Transparansi';
import Layanan from '@/pages/public/Layanan';
import Agenda from '@/pages/public/Agenda';
import Galeri from '@/pages/public/Galeri';
import Umkm from '@/pages/public/Umkm';
import Kontak from '@/pages/public/Kontak';
import Login from '@/pages/admin/Login';
import Beranda from '@/pages/admin/Beranda';
import AgendaAdmin from '@/pages/admin/Agenda';
import Pengaduan from '@/pages/admin/Pengaduan';
import Placeholder from '@/pages/admin/Placeholder';
import { getAuthUser, onAuthChange } from '@/lib/auth';

function AdminGuard() { const [user,setUser] = useState(() => getAuthUser()); useEffect(() => onAuthChange(setUser), []); return user ? <AdminLayout /> : <Navigate to="/admin/login" replace />; }
export default function App() { return <Routes><Route element={<PublicLayout />}><Route path="/" element={<Home />} /><Route path="/profil" element={<Profil />} /><Route path="/data" element={<Data />} /><Route path="/transparansi" element={<Transparansi />} /><Route path="/layanan" element={<Layanan />} /><Route path="/agenda" element={<Agenda />} /><Route path="/galeri" element={<Galeri />} /><Route path="/umkm" element={<Umkm />} /><Route path="/kontak" element={<Kontak />} /></Route><Route path="/admin/login" element={<Login />} /><Route path="/admin" element={<AdminGuard />}><Route index element={<Beranda />} /><Route path="agenda" element={<AgendaAdmin />} /><Route path="pengaduan" element={<Pengaduan />} /><Route path="profil" element={<Placeholder />} /><Route path="data" element={<Placeholder />} /><Route path="transparansi" element={<Placeholder />} /><Route path="layanan" element={<Placeholder />} /><Route path="galeri" element={<Placeholder />} /><Route path="umkm" element={<Placeholder />} /><Route path="pengaturan" element={<Placeholder />} /></Route><Route path="*" element={<Navigate to="/" replace />} /></Routes>; }
