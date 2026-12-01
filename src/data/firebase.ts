// Firebase bağlantısı. Değerler .env dosyasından gelir (bkz. .env.example).
// Değerler boşsa — ya da bağlantı kurulamazsa — uygulama demo verilerle çalışır, çökmez.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApps, initializeApp } from 'firebase/app';
import { Firestore, getFirestore } from 'firebase/firestore';

const config = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

type AuthLike = { currentUser: { uid: string } | null };
type AuthModule = {
  initializeAuth: (app: unknown, opts: { persistence: unknown }) => AuthLike;
  getAuth: (app: unknown) => AuthLike;
  getReactNativePersistence?: (storage: unknown) => unknown;
  signInAnonymously: (auth: AuthLike) => Promise<{ user: { uid: string } }>;
};

let db: Firestore | null = null;
let auth: AuthLike | null = null;
let authMod: AuthModule | null = null;

if (config.apiKey && config.projectId) {
  try {
    const app = getApps()[0] ?? initializeApp(config);
    db = getFirestore(app);
    try {
      // React Native derlemesinde getReactNativePersistence 'firebase/auth' içinden gelir.
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      // @ts-ignore — require Metro tarafından sağlanır
      authMod = require('firebase/auth') as AuthModule;
      auth = authMod.getReactNativePersistence
        ? authMod.initializeAuth(app, { persistence: authMod.getReactNativePersistence(AsyncStorage) })
        : authMod.getAuth(app);
    } catch {
      auth = null; // oturum açılamazsa okuma yine çalışır; yazma işlemleri atlanır
    }
  } catch {
    db = null;
  }
}

export { db };
export const firebaseEnabled = db !== null;

/** Misafirler ve animatörler için anonim oturum (telefon başına sabit kimlik). */
export async function ensureUid(): Promise<string | null> {
  if (!auth || !authMod) return null;
  if (auth.currentUser) return auth.currentUser.uid;
  try {
    const cred = await authMod.signInAnonymously(auth);
    return cred.user.uid;
  } catch {
    return null;
  }
}
