import type { LucideIcon } from 'lucide-react';

interface StatCardProps { label: string; value: string; icon: LucideIcon; tone?: 'green' | 'orange' | 'blue' | 'red'; }
export default function StatCard({ label, value, icon: Icon, tone = 'green' }: StatCardProps) {
  return <article className="admin-stat-card"><span className={`stat-dot stat-dot-${tone}`} /><div><p>{label}</p><strong>{value}</strong></div><Icon size={20} aria-hidden="true" /></article>;
}
