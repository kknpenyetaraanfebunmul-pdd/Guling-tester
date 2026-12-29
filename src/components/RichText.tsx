import { toHtml } from '@/lib/rich';

export default function RichText({ value }: { value: string }) {
  return <div className="rich-text" dangerouslySetInnerHTML={{ __html: toHtml(value) }} />;
}
