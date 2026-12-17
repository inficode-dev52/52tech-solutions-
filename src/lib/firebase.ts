import { initializeApp, getApps, getApp } from 'firebase/app';
import { getDatabase, ref, get, onValue, type Unsubscribe } from 'firebase/database';

// Public Firebase configuration (Realtime Database only — NO Firebase Storage initialized)
const firebaseConfig = {
  apiKey: "AIzaSyBYuYHArheoEj0OT7xCf04FtFrKmiObY",
  authDomain: "techsolutions-7a01b.firebaseapp.com",
  databaseURL: "https://techsolutions-7a01b-default-rtdb.firebaseio.com",
  projectId: "techsolutions-7a01b",
  messagingSenderId: "860049641807",
  appId: "1:860049641807:web:6a3527ffd73355688fb53a"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const rtdb = getDatabase(app);

/**
 * Strict URL validation for externally hosted HTTPS assets (images, PDFs, demos).
 * Blocks javascript:, data:, http:, and relative protocol-less injection vectors.
 */
export function isSafeHttpsUrl(rawUrl?: string | null): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed.startsWith('https://')) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

/**
 * Validates either safe local generated asset path (/src/assets/...) or strict HTTPS URL.
 */
export function isSafeMediaUrl(rawUrl?: string | null): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (trimmed.startsWith('/src/assets/')) return true;
  return isSafeHttpsUrl(trimmed);
}

export async function readPublicNode<T>(subPath: string): Promise<T | null> {
  try {
    const cleanPath = subPath.replace(/^\/+/, '');
    const snapshot = await get(ref(rtdb, `public/${cleanPath}`));
    if (snapshot.exists()) {
      return snapshot.val() as T;
    }
    return null;
  } catch (err) {
    throw err instanceof Error ? err : new Error('Failed to read database node');
  }
}

export function subscribePublicNode<T>(
  subPath: string,
  onData: (val: T | null) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const cleanPath = subPath.replace(/^\/+/, '');
  const nodeRef = ref(rtdb, `public/${cleanPath}`);
  return onValue(
    nodeRef,
    (snapshot) => {
      onData(snapshot.exists() ? (snapshot.val() as T) : null);
    },
    (err) => {
      if (onError) {
        onError(err);
      } else {
        onData(null);
      }
    }
  );
}
