import { initializeApp } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

const hasFirebaseConfig = Object.values(firebaseConfig).some(Boolean);

let app = null;
let auth = null;
let db = null;
let googleProvider = null;

if (hasFirebaseConfig) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  googleProvider = new GoogleAuthProvider();
}

export { auth, db, googleProvider, hasFirebaseConfig as isFirebaseConfigured };

export const subscribeToAuth = (callback) => {
  if (!auth) {
    callback(null);
    return () => {};
  }

  return onAuthStateChanged(auth, callback);
};

export const signInWithGoogle = async () => {
  if (!auth || !googleProvider) {
    throw new Error('Firebase is not configured yet. Add your project credentials to the environment variables.');
  }

  return signInWithPopup(auth, googleProvider);
};

export const signInWithEmailPassword = async (email, password) => {
  if (!auth) {
    throw new Error('Firebase is not configured yet. Add your project credentials to the environment variables.');
  }

  return signInWithEmailAndPassword(auth, email, password);
};

export const createAccount = async (email, password, displayName) => {
  if (!auth) {
    throw new Error('Firebase is not configured yet. Add your project credentials to the environment variables.');
  }

  const result = await createUserWithEmailAndPassword(auth, email, password);

  if (displayName && result.user) {
    await updateProfile(result.user, { displayName });
  }

  return result;
};

export const resetPassword = async (email) => {
  if (!auth) {
    throw new Error('Firebase is not configured yet. Add your project credentials to the environment variables.');
  }

  return sendPasswordResetEmail(auth, email);
};

export const logout = async () => {
  if (!auth) {
    return;
  }

  return signOut(auth);
};

export const saveUserProfile = async (user, extras = {}) => {
  if (!db || !user) {
    return;
  }

  const profileRef = doc(db, 'users', user.uid);
  const snapshot = await getDoc(profileRef);

  if (!snapshot.exists()) {
    await setDoc(profileRef, {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || user.email?.split('@')[0] || 'Student',
      createdAt: serverTimestamp(),
      attendanceGoal: 75,
      attendance: 86,
      streak: 7,
      lastUpdated: serverTimestamp(),
      ...extras,
    });
  } else {
    await setDoc(profileRef, {
      lastUpdated: serverTimestamp(),
      ...extras,
    }, { merge: true });
  }
};

export const getSubjectsForUser = async (user) => {
  if (!db || !user) {
    return [];
  }

  const snapshot = await getDocs(collection(db, 'users', user.uid, 'subjects'));
  return snapshot.docs.map((subjectDoc) => ({ id: subjectDoc.id, ...subjectDoc.data() }));
};

export const addSubjectForUser = async (user, subject) => {
  if (!db || !user) {
    return null;
  }

  const ref = await addDoc(collection(db, 'users', user.uid, 'subjects'), {
    ...subject,
    createdAt: serverTimestamp(),
  });

  return { id: ref.id, ...subject };
};

export const updateSubjectForUser = async (user, subjectId, updates) => {
  if (!db || !user || !subjectId) {
    return null;
  }

  const ref = doc(db, 'users', user.uid, 'subjects', subjectId);
  await updateDoc(ref, { ...updates, updatedAt: serverTimestamp() });
  return { id: subjectId, ...updates };
};

export const deleteSubjectForUser = async (user, subjectId) => {
  if (!db || !user || !subjectId) {
    return;
  }

  await deleteDoc(doc(db, 'users', user.uid, 'subjects', subjectId));
};
