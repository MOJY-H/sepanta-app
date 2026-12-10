import { randomUUID } from 'node:crypto';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { del, put } from '@vercel/blob';
import { env } from '../config/env.js';

export const uploadsDir = path.resolve(process.cwd(), 'uploads');

// Vercel Blob is used when a real token is configured; otherwise files go to ./uploads (local dev).
const useBlob = env.BLOB_READ_WRITE_TOKEN !== '' && env.BLOB_READ_WRITE_TOKEN !== 'your-vercel-token';

export async function uploadFile(folder: string, filename: string, body: Buffer, contentType: string): Promise<string> {
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
  if (useBlob) {
    const blob = await put(`${folder}/${safeName}`, body, {
      access: 'public',
      contentType,
      addRandomSuffix: true,
      token: env.BLOB_READ_WRITE_TOKEN,
    });
    return blob.url;
  }
  const relative = `${folder}/${randomUUID()}-${safeName}`;
  const target = path.join(uploadsDir, relative);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, body);
  return `${env.API_PUBLIC_URL}/uploads/${relative}`;
}

export async function deleteFile(url: string): Promise<void> {
  try {
    if (useBlob) {
      await del(url, { token: env.BLOB_READ_WRITE_TOKEN });
      return;
    }
    const prefix = `${env.API_PUBLIC_URL}/uploads/`;
    if (url.startsWith(prefix)) await unlink(path.join(uploadsDir, url.slice(prefix.length)));
  } catch {
    // Best effort: a missing file must not block the request.
  }
}
