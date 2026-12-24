import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const maxDuration = 60;

const BASE = (process.env.INFERENCE_URL || '').replace(/\/$/, '');
const TOKEN = process.env.HF_TOKEN || '';

/**
 * Uploads one NIfTI file to the inference server.
 *
 * Files go up one per request because a hosting platform may cap the size of a
 * single serverless request (Vercel rejects anything over 4.5 MB, and a BraTS
 * case is about 10 MB across its four sequences).
 */
export async function POST(req: NextRequest) {
  if (!BASE) {
    return NextResponse.json(
      { error: 'not_connected', message: 'No inference server configured (INFERENCE_URL is empty).' },
      { status: 503 },
    );
  }

  const incoming = await req.formData().catch(() => null);
  const file = incoming?.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'bad_request', message: 'missing file' }, { status: 400 });
  }

  const form = new FormData();
  form.append('files', file, file.name);
  const headers: Record<string, string> = TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {};

  try {
    const res = await fetch(`${BASE}/gradio_api/upload`, { method: 'POST', body: form, headers });
    if (!res.ok) {
      return NextResponse.json(
        { error: 'upstream_failed', message: `upload failed (${res.status})` },
        { status: 502 },
      );
    }
    const paths = (await res.json()) as string[] | string;
    const path = Array.isArray(paths) ? paths[0] : paths;
    if (!path) {
      return NextResponse.json({ error: 'upstream_failed', message: 'upload returned no path' }, { status: 502 });
    }
    return NextResponse.json({ path });
  } catch (err) {
    return NextResponse.json(
      { error: 'upstream_failed', message: err instanceof Error ? err.message : 'upload failed' },
      { status: 502 },
    );
  }
}
