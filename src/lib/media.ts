export function extractDriveId(raw: string): string | null {
  const match = raw.match(/\/d\/([a-zA-Z0-9_-]+)|[?&]id=([a-zA-Z0-9_-]+)/);
  return match?.[1] || match?.[2] || null;
}

function isDriveUrl(raw: string): boolean {
  return /(?:drive|docs)\.google\.com/.test(raw);
}

export function toImageUrl(raw: string): string {
  if (!raw) return '';
  const id = isDriveUrl(raw) ? extractDriveId(raw) : null;
  return id ? `https://lh3.googleusercontent.com/d/${id}=w1200` : raw;
}

export function toPreviewUrl(raw?: string): string | null {
  if (!raw || !raw.startsWith('http')) return null;
  const id = isDriveUrl(raw) ? extractDriveId(raw) : null;
  return id ? `https://drive.google.com/file/d/${id}/preview` : raw;
}

export function toDownloadUrl(raw?: string): string | null {
  if (!raw || !raw.startsWith('http')) return null;
  const id = isDriveUrl(raw) ? extractDriveId(raw) : null;
  return id ? `https://drive.google.com/uc?export=download&id=${id}` : raw;
}
