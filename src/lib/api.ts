// Real endpoints live in /api on Vercel.
export async function uploadFile(file: File): Promise<{ url: string }> {
  await new Promise<void>((resolve) => window.setTimeout(resolve, 400));
  return { url: `mock://uploads/${encodeURIComponent(file.name)}` };
}
