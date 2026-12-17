import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

// Firebase Auth + Realtime Database ONLY (NO Firebase Storage)
const firebaseConfig = {
  apiKey: "AIzaSyBYuYHArheoEj0OT7xCf04FtFrKmiObY",
  authDomain: "techsolutions-7a01b.firebaseapp.com",
  databaseURL: "https://techsolutions-7a01b-default-rtdb.firebaseio.com",
  projectId: "techsolutions-7a01b",
  messagingSenderId: "860049641807",
  appId: "1:860049641807:web:6a3527ffd73355688fb53a"
};

export const AUTHORIZED_ADMIN_UID = '54QD47BayGVHyYf9Y2W5SMyJPeD3';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const rtdb = getDatabase(app);

export function isValidHttpsPdfUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed.startsWith('https://')) return false;
  try {
    const u = new URL(trimmed);
    return u.protocol === 'https:' && Boolean(u.hostname);
  } catch {
    return false;
  }
}
