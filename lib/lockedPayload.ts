// Opens codes locked by the app. The byte layout is defined in
// qrvault-app/android/app/src/main/java/com/qrvault/LockedPayload.kt:
//   version(1) | iterations(4) | salt(16) | iv(12) | AES-256-GCM ciphertext + tag
const HEADER = 33;
const TAG = 16;

export type LockedField = { type: string; label: string; value: string; secret?: string };
export type LockedContents = { title: string; fields: LockedField[] };

const fromBase64Url = (text: string) =>
  Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

const iterationsOf = (bytes: Uint8Array) => new DataView(bytes.buffer).getUint32(1);

/** Null when the link is damaged or was not made by QR Vault. */
export function parsePayload(text: string): Uint8Array | null {
  if (!/^[\w-]+$/.test(text) || text.length > 4000) return null;
  try {
    const bytes = fromBase64Url(text);
    if (bytes.length <= HEADER + TAG || bytes[0] !== 1) return null;
    const iterations = iterationsOf(bytes);
    return iterations >= 100_000 && iterations <= 1_000_000 ? bytes : null;
  } catch {
    return null;
  }
}

/** Null when the password is wrong. Runs entirely in the browser. */
export async function unlock(bytes: Uint8Array, password: string): Promise<LockedContents | null> {
  const base = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password.normalize('NFKC')),
    'PBKDF2',
    false,
    ['deriveKey'],
  );
  const key = await crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt: bytes.slice(5, 21),
      iterations: iterationsOf(bytes),
    },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt'],
  );
  let plain: ArrayBuffer;
  try {
    plain = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: bytes.slice(21, HEADER), additionalData: bytes.slice(0, HEADER) },
      key,
      bytes.slice(HEADER),
    );
  } catch {
    return null;
  }
  const { t, f } = JSON.parse(new TextDecoder().decode(plain)) as { t: string; f: string[][] };
  return {
    title: String(t),
    fields: f.map(([type, label, value, secret]) => ({ type, label, value, secret })),
  };
}

/** A tappable target for the field, limited to schemes that are safe to open. */
export function hrefFor({ type, value }: LockedField): string | undefined {
  if (type === 'phone') return `tel:${value.replace(/[^\d+]/g, '')}`;
  if (type === 'email') return `mailto:${encodeURIComponent(value).replace(/%40/g, '@')}`;
  if (type !== 'link') return undefined;
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}
