import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { url } from './site';

export interface Asset {
  name: string;
  size: number;
  browser_download_url: string;
  digest?: string | null;
}
export interface Release {
  tag_name: string;
  html_url: string;
  published_at: string;
  assets: Asset[];
}

/** Rilis terbaru saat build. `null` berarti repo belum punya rilis. */
async function latest(repo: string, tries = 3): Promise<Release | null> {
  const token = process.env.GITHUB_TOKEN;
  const res = await fetch(`https://api.github.com/repos/fndiamd/${repo}/releases/latest`, {
    headers: {
      Accept: 'application/vnd.github+json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  }).catch((error) => {
    if (tries <= 1) throw error;
    return null;
  });
  if (!res) return latest(repo, tries - 1);
  if (res.status === 404) return null;
  // Build digagalkan supaya situs lama tetap tayang, bukan diganti halaman tanpa unduhan.
  if (!res.ok) throw new Error(`Gagal membaca rilis ${repo}: HTTP ${res.status}`);
  return res.json();
}

const [app, server] = await Promise.all([latest('aveska'), latest('aveska-collector')]);

export const serverRelease = server;

/** APK yang ikut di situs (public/apk). Ganti file dan dua nilai ini setiap ada build baru. */
const bundled = { version: '0.5.0', builtAt: '2027-01-01T00:00:00+07:00' };

function bundledApk() {
  const name = `aveska-${bundled.version}.apk`;
  const file = readFileSync(`public/apk/${name}`);
  return {
    version: bundled.version,
    date: bundled.builtAt,
    href: url(`apk/${name}`),
    size: file.length,
    sha256: createHash('sha256').update(file).digest('hex') as string | undefined,
  };
}

const released = app?.assets.find((a) => a.name.endsWith('.apk'));

/** Rilis GitHub didahulukan begitu repo aveska punya APK di sana. */
export const apk: ReturnType<typeof bundledApk> =
  app && released
    ? {
        version: app.tag_name.replace(/^v/, ''),
        date: app.published_at,
        href: released.browser_download_url,
        size: released.size,
        sha256: released.digest?.replace('sha256:', ''),
      }
    : bundledApk();

export const MIN_ANDROID = 'Android 7.0';

export const megabytes = (bytes: number) =>
  `${(bytes / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })} MB`;

export const releaseDate = (iso: string) =>
  new Date(iso).toLocaleDateString('id-ID', { dateStyle: 'long', timeZone: 'Asia/Jakarta' });
