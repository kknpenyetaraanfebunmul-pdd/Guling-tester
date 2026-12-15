interface ToastProps { message: string; onClose: () => void; }
export default function Toast({ message, onClose }: ToastProps) { return <div className="toast" role="status">{message}<button onClick={onClose} aria-label="Tutup notifikasi">×</button></div>; }
