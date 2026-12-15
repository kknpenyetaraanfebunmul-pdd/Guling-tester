import type { ComplaintStatus } from '@/lib/types';

interface StatusBadgeProps { status: ComplaintStatus | 'Tampil' | 'Tersembunyi'; }
export default function StatusBadge({ status }: StatusBadgeProps) { return <span className={`status-badge status-${status.toLowerCase()}`}>{status}</span>; }
