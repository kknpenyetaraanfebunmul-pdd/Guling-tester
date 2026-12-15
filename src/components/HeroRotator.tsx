import { useEffect, useState } from 'react';
const messages = ['Ruang tumbuh bersama warga.', 'Layanan desa, lebih dekat.', 'Gunung Lingai, bergerak bersama.'];
export default function HeroRotator() { const [index, setIndex] = useState(0); useEffect(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined; const timer = window.setInterval(() => setIndex((current) => (current + 1) % messages.length), 4500); return () => window.clearInterval(timer); }, []); return <span key={messages[index]} className="hero-rotator">{messages[index]}</span>; }
