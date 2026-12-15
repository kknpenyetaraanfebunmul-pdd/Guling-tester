import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FlipButtonProps { children: React.ReactNode; to?: string; onClick?: () => void; secondary?: boolean; }
export default function FlipButton({ children, to, onClick, secondary = false }: FlipButtonProps) {
  const content = <><span className="flip-face flip-front">{children}</span><span className="flip-face flip-back">Buka sekarang <ArrowUpRight size={16} /></span></>;
  if (to) return <Link to={to} className={`flip-button ${secondary ? 'flip-secondary' : ''}`} aria-label={String(children)}>{content}</Link>;
  return <button className={`flip-button ${secondary ? 'flip-secondary' : ''}`} onClick={onClick} aria-label={String(children)}>{content}</button>;
}
