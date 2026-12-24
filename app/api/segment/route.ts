import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const maxDuration = 120;

const BASE = (process.env.INFERENCE_URL || '').replace(/\/$/, '');
const TOKEN = process.env.HF_TOKEN || '';
const API_NAME = process.env.INFERENCE_API_NAME || 'ui_predict';

type FileData = { path: string; meta: { _type: 'gradio.FileData' } };

function authHeaders(extra: Record<string, string> = {}): Record<string, string> {
  return TOKEN ? { ...extra, Authorization: `Bearer ${TOKEN}` } : extra;
}

async function uploadOne(base: string, file: File): Promise<FileData> {
  const form = new FormData();
  form.append('files', file, file.name);
  const res = await fetch(`${base}/gradio_api/upload`, { method: 'POST', body: form, headers: authHeaders() });
  if (!res.ok) throw new Error(`upload failed (${res.status})`);
  const paths = (await res.json()) as string[] | string;
  const path = Array.isArray(paths) ? paths[0] : paths;
  if (!path) throw new Error('upload returned no path');
  return { path, meta: { _type: 'gradio.FileData' } };
}

async function callSpace(base: string, data: unknown[]) {
  const start = await fetch(`${base}/gradio_api/call/${API_NAME}`, {
    method: 'POST',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ data }),
  });
  if (!start.ok) throw new Error(`call failed (${start.status})`);
  const { event_id: eventId } = (await start.json()) as { event_id: string };

  const stream = await fetch(`${base}/gradio_api/call/${API_NAME}/${eventId}`, { headers: authHeaders() });
  if (!stream.ok || !stream.body) throw new Error(`stream failed (${stream.status})`);

  const reader = stream.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let last: string | null = null;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';
    for (const line of lines) {
      if (!line.startsWith('data:')) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === 'null') continue;
      last = payload;
    }
  }
  if (!last) throw new Error('no result from the space');
  const parsed = JSON.parse(last) as { error?: string; message?: string } | unknown[];
  if (!Array.isArray(parsed)) {
    throw new Error((parsed as { error?: string }).error || 'the space returned an error');
  }
  return parsed;
}

export async function GET() {
  if (!BASE) return NextResponse.json({ connected: false, reason: 'INFERENCE_URL is empty' });
  try {
    const res = await fetch(`${BASE}/gradio_api/info`, { signal: AbortSignal.timeout(8000), headers: authHeaders() });
    return NextResponse.json({ connected: res.ok, endpoint: `${BASE}/gradio_api/call/${API_NAME}` });
  } catch (err) {
    return NextResponse.json({
      connected: false,
      reason: err instanceof Error ? err.message : 'unreachable',
    });
  }
}

/**
 * Runs one case.
 *
 * Accepts JSON with the file paths returned by /api/upload:
 *   { files: { t1, t1ce, t2, flair, gt? }, case_id? }
 * Small uploads sent as multipart are still accepted for convenience.
 */
export async function POST(req: NextRequest) {
  if (!BASE) {
    return NextResponse.json(
      { error: 'not_connected', message: 'No inference server configured (INFERENCE_URL is empty).' },
      { status: 503 },
    );
  }

  const keys = ['t1', 't1ce', 't2', 'flair'] as const;
  let paths: Record<string, string | undefined> = {};
  let caseId = 'case';

  const contentType = req.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const body = (await req.json().catch(() => null)) as
      | { files?: Record<string, string>; case_id?: string }
      | null;
    if (!body?.files) {
      return NextResponse.json({ error: 'bad_request', message: 'missing files' }, { status: 400 });
    }
    paths = body.files;
    caseId = (body.case_id || '').trim() || 'case';
  } else {
    const incoming = await req.formData().catch(() => null);
    if (!incoming) {
      return NextResponse.json({ error: 'bad_request', message: 'Expected JSON or multipart form data.' }, { status: 400 });
    }
    try {
      for (const key of keys) {
        const file = incoming.get(key);
        if (!(file instanceof File)) {
          return NextResponse.json({ error: 'bad_request', message: `missing ${key}` }, { status: 400 });
        }
        paths[key] = (await uploadOne(BASE, file)).path;
      }
      const gt = incoming.get('gt');
      if (gt instanceof File) paths.gt = (await uploadOne(BASE, gt)).path;
      caseId = ((incoming.get('case_id') as string) || '').trim() || 'case';
    } catch (err) {
      return NextResponse.json(
        { error: 'upstream_failed', message: err instanceof Error ? err.message : 'upload failed' },
        { status: 502 },
      );
    }
  }

  for (const key of keys) {
    if (typeof paths[key] !== 'string') {
      return NextResponse.json({ error: 'bad_request', message: `missing ${key}` }, { status: 400 });
    }
  }

  try {
    const data: unknown[] = keys.map((key) => ({
      path: paths[key] as string,
      meta: { _type: 'gradio.FileData' as const },
    }));
    data.push(typeof paths.gt === 'string' ? { path: paths.gt, meta: { _type: 'gradio.FileData' as const } } : null);
    data.push(caseId);

    const out = await callSpace(BASE, data);
    const raw = out[3];
    return NextResponse.json(typeof raw === 'string' ? JSON.parse(raw) : raw);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'inference failed';
    return NextResponse.json({ error: 'upstream_failed', message }, { status: 502 });
  }
}
