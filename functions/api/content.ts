interface KVNamespaceLike {
  list(options?: { cursor?: string }): Promise<{ keys: { name: string }[]; list_complete: boolean; cursor?: string }>;
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

interface Env {
  GULING_KV: KVNamespaceLike;
  ADMIN_TOKEN?: string;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export const onRequestGet = async ({ env }: { env: Env }) => {
  try {
    const rows: { key: string; value: string }[] = [];
    let cursor: string | undefined;

    do {
      const list = await env.GULING_KV.list(cursor ? { cursor } : undefined);
      const values = await Promise.all(
        list.keys.map(async (k) => ({
          key: k.name,
          value: await env.GULING_KV.get(k.name),
        }))
      );
      for (const item of values) {
        if (item.value !== null) rows.push({ key: item.key, value: item.value });
      }
      cursor = list.list_complete ? undefined : list.cursor;
    } while (cursor);

    return json(rows);
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : 'Gagal membaca KV' }, 500);
  }
};

export const onRequestPut = async ({ request, env }: { request: Request; env: Env }) => {
  const auth = request.headers.get('Authorization') || '';
  const token = auth.replace(/^Bearer\s+/i, '').trim();
  if (!token || token === 'null' || token === 'undefined') {
    return json({ error: 'Unauthorized' }, 401);
  }
  if (env.ADMIN_TOKEN && token !== env.ADMIN_TOKEN) {
    return json({ error: 'Token tidak valid' }, 403);
  }

  try {
    const body = (await request.json()) as { key?: string; value?: unknown };
    if (!body.key || body.value === undefined) {
      return json({ error: 'key dan value wajib diisi' }, 400);
    }
    const serialized = typeof body.value === 'string' ? body.value : JSON.stringify(body.value);
    await env.GULING_KV.put(body.key, serialized);
    return json({ ok: true, key: body.key });
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : 'Gagal menyimpan ke KV' }, 500);
  }
};
