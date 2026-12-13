import { NextRequest, NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/api-auth';
import { findUserByEmail } from '@/lib/supabase/db';
import { getPlanLimits } from '@/lib/planLimits';

import type JSZip from 'jszip';

const MAX_ZIP_SIZE = 512 * 1024;
/** Voci dell'archivio esaminate al massimo, file o cartelle che siano. */
const MAX_ENTRIES = 500;

type StreamableEntry = {
  internalStream(type: 'uint8array'): JSZip.JSZipStreamHelper<Uint8Array>;
};

/**
 * Decomprime una voce a pezzi e si ferma appena supera `maxBytes`.
 * Non ci si può fidare della dimensione dichiarata nell'header dello ZIP:
 * un archivio da pochi KB può espandersi a gigabyte (zip bomb).
 * Ritorna null se la voce è troppo grande.
 */
function readEntryCapped(entry: JSZip.JSZipObject, maxBytes: number): Promise<Uint8Array | null> {
  return new Promise((resolve, reject) => {
    const chunks: Uint8Array[] = [];
    let total = 0;
    let settled = false;
    const stream = (entry as unknown as StreamableEntry).internalStream('uint8array');
    stream
      .on('data', (chunk) => {
        if (settled) return;
        total += chunk.length;
        if (total > maxBytes) {
          settled = true;
          stream.pause();
          resolve(null);
          return;
        }
        chunks.push(chunk);
      })
      .on('error', (err) => {
        if (settled) return;
        settled = true;
        reject(err);
      })
      .on('end', () => {
        if (settled) return;
        settled = true;
        const out = new Uint8Array(total);
        let offset = 0;
        for (const c of chunks) {
          out.set(c, offset);
          offset += c.length;
        }
        resolve(out);
      })
      .resume();
  });
}

const ALLOWED_EXT = new Set([
  'js', 'jsx', 'ts', 'tsx', 'py', 'java', 'cpp', 'c', 'go', 'rs', 'php', 'sql', 'css', 'html', 'json',
]);

function detectLanguageFromFilename(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  const map: Record<string, string> = {
    js: 'javascript', jsx: 'javascript', ts: 'typescript', tsx: 'typescript',
    py: 'python', java: 'java', cpp: 'cpp', c: 'c', go: 'go', rs: 'rust',
    php: 'php', sql: 'sql', css: 'css', html: 'markup', json: 'json',
  };
  return map[ext] || 'javascript';
}

export async function POST(req: NextRequest) {
  try {
    // Verifica piano prima di permettere ZIP
    const authUser = await getAuthUser(req);
    const plan = authUser?.email ? (await findUserByEmail(authUser.email).catch(() => null))?.plan || 'free' : 'guest';
    const limits = getPlanLimits(plan);
    if (!limits.allowZip) {
      return NextResponse.json({ error: `L'estrazione ZIP richiede il piano Pro o Enterprise. Il tuo piano attuale è "${plan}".` }, { status: 403 });
    }
    const MAX_FILES = limits.maxFiles;
    const MAX_FILE_SIZE = limits.maxCharsPerFile;
    // In UTF-8 un carattere occupa al massimo 4 byte.
    const MAX_FILE_BYTES = MAX_FILE_SIZE * 4;
    // Byte decompressi in totale, compresi quelli dei file poi scartati.
    let budgetBytes = limits.maxTotalChars * 4;

    const formData = await req.formData();
    const zipFile = formData.get('file');
    if (!zipFile || typeof zipFile === 'string') {
      return NextResponse.json({ error: 'File ZIP richiesto' }, { status: 400 });
    }

    if (zipFile.size > MAX_ZIP_SIZE) {
      return NextResponse.json({ error: 'ZIP troppo grande (max 512KB)' }, { status: 400 });
    }

    const { default: JSZip } = await import('jszip');
    const buffer = await zipFile.arrayBuffer();
    const zip = await JSZip.loadAsync(buffer);

    const files: Array<{ name: string; path: string; content: string; language: string }> = [];
    const allNames = Object.keys(zip.files);
    if (allNames.length > MAX_ENTRIES) {
      return NextResponse.json(
        { error: `Lo ZIP contiene troppe voci (max ${MAX_ENTRIES})` },
        { status: 400 },
      );
    }
    const entries = allNames.filter(
      (name) => !zip.files[name].dir && !name.startsWith('__MACOSX'),
    );
    const decoder = new TextDecoder('utf-8');

    for (const name of entries) {
      if (files.length >= MAX_FILES) break;
      const baseName = name.split('/').pop();
      if (!baseName) continue;
      const ext = baseName.split('.').pop()?.toLowerCase() || '';
      if (!ALLOWED_EXT.has(ext)) continue;

      if (budgetBytes <= 0) break;
      const bytes = await readEntryCapped(zip.files[name], Math.min(MAX_FILE_BYTES, budgetBytes));
      if (!bytes) {
        budgetBytes -= Math.min(MAX_FILE_BYTES, budgetBytes);
        continue;
      }
      budgetBytes -= bytes.length;
      const content = decoder.decode(bytes);
      if (content.length > MAX_FILE_SIZE) continue;

      files.push({
        name: baseName,
        path: name,
        content,
        language: detectLanguageFromFilename(baseName),
      });
    }

    if (files.length === 0) {
      return NextResponse.json(
        { error: 'Nessun file di codice supportato trovato nello ZIP' },
        { status: 400 },
      );
    }

    return NextResponse.json({ files });
  } catch (error) {
    console.error('ZIP extract error:', error);
    return NextResponse.json({ error: 'Impossibile leggere lo ZIP' }, { status: 500 });
  }
}
