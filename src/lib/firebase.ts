import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, User, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import { getFirestore, collection, doc, setDoc, getDoc, getDocs, addDoc, updateDoc, query, where, orderBy, limit, Timestamp, deleteDoc } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { generateUsername, getRandomAvatar } from './utils';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBeHgtghvmF3ppnXZARW4YAAhBYxJkcU4k",
  authDomain: "local-a9f90.firebaseapp.com",
  projectId: "local-a9f90",
  storageBucket: "local-a9f90.firebasestorage.app",
  messagingSenderId: "250915224072",
  appId: "1:250915224072:web:56b2d6f7f2ff8696dd6fbd",
  measurementId: "G-33ZZVZTHTC"
};

// Initialize Firebase (prevent duplicate initialization)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Auth providers
const googleProvider = new GoogleAuthProvider();

// ============ AUTH FUNCTIONS ============

export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    // Check if user exists in Firestore
    const userDoc = await getDoc(doc(db, 'users', user.uid));

    if (!userDoc.exists()) {
      // Create new user profile with auto-generated username and avatar
      const nameParts = user.displayName?.split(' ') || [];
      const firstName = nameParts[0];
      const lastName = nameParts[1];

      const newUser = {
        id: user.uid,
        email: user.email,
        username: generateUsername(firstName, lastName),
        displayName: user.displayName || '',
        avatar: getRandomAvatar(),
        phone: user.phoneNumber || '',
        createdAt: Timestamp.now()
      };

      await setDoc(doc(db, 'users', user.uid), newUser);
      return { user: result.user, profile: newUser, isNewUser: true };
    }

    return { user: result.user, profile: userDoc.data(), isNewUser: false };
  } catch (error) {
    console.error('Google sign in error:', error);
    throw error;
  }
}

export async function signUpWithEmail(email: string, password: string) {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;

    // Send email verification
    await sendEmailVerification(user);

    // Create user profile
    const emailPrefix = email.split('@')[0];
    const newUser = {
      id: user.uid,
      email: user.email,
      username: generateUsername(emailPrefix),
      displayName: '',
      avatar: getRandomAvatar(),
      phone: '',
      createdAt: Timestamp.now()
    };

    await setDoc(doc(db, 'users', user.uid), newUser);
    return { user: result.user, profile: newUser };
  } catch (error) {
    console.error('Email sign up error:', error);
    throw error;
  }
}

export async function signInWithEmail(email: string, password: string) {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const userDoc = await getDoc(doc(db, 'users', result.user.uid));
    return { user: result.user, profile: userDoc.data() };
  } catch (error) {
    console.error('Email sign in error:', error);
    throw error;
  }
}

export async function logOut() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Sign out error:', error);
    throw error;
  }
}

export function onAuthChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

export async function getCurrentUserProfile() {
  const user = auth.currentUser;
  if (!user) return null;

  const userDoc = await getDoc(doc(db, 'users', user.uid));
  return userDoc.exists() ? userDoc.data() : null;
}

export async function updateUserProfile(userId: string, data: Partial<{ username: string; displayName: string; avatar: string; phone: string }>) {
  await updateDoc(doc(db, 'users', userId), data);
}

// ============ POST FUNCTIONS ============

export async function createPost(data: {
  userId: string;
  title: string;
  description: string;
  link?: string;
  image?: string;
  category: string;
  tags: string[];
  area: string;
  city: string;
  urgency: string;
}) {
  const postRef = await addDoc(collection(db, 'posts'), {
    ...data,
    status: 'active',
    pitchCount: 0,
    createdAt: Timestamp.now()
  });
  return postRef.id;
}

export async function getPost(postId: string) {
  const postDoc = await getDoc(doc(db, 'posts', postId));
  if (!postDoc.exists()) return null;

  const postData = postDoc.data();

  // Get user info
  const userDoc = await getDoc(doc(db, 'users', postData.userId));

  return {
    id: postDoc.id,
    title: postData.title as string,
    description: postData.description as string,
    link: postData.link as string | undefined,
    image: postData.image as string | undefined,
    category: postData.category as string,
    tags: postData.tags as string[],
    area: postData.area as string,
    city: postData.city as string,
    urgency: postData.urgency as string,
    status: postData.status as string,
    pitchCount: postData.pitchCount as number,
    userId: postData.userId as string,
    user: userDoc.exists() ? userDoc.data() : null,
    createdAt: postData.createdAt?.toDate() || new Date()
  };
}

export async function getPosts(filters?: {
  category?: string;
  city?: string;
  area?: string;
  limitCount?: number;
}) {
  let q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));

  if (filters?.city) {
    q = query(collection(db, 'posts'), where('city', '==', filters.city), orderBy('createdAt', 'desc'));
  }

  if (filters?.limitCount) {
    q = query(q, limit(filters.limitCount));
  }

  const snapshot = await getDocs(q);
  const posts = await Promise.all(
    snapshot.docs.map(async (docSnap) => {
      const data = docSnap.data();
      const userDoc = await getDoc(doc(db, 'users', data.userId));

      return {
        id: docSnap.id,
        ...data,
        user: userDoc.exists() ? userDoc.data() : null,
        createdAt: data.createdAt?.toDate() || new Date()
      } as {
        id: string;
        category: string;
        area: string;
        city: string;
        user: ReturnType<typeof userDoc.data> | null;
        createdAt: Date;
        [key: string]: unknown;
      };
    })
  );

  // Apply client-side filters for category and area (Firestore limitation on multiple where clauses)
  let filteredPosts = posts;
  if (filters?.category && filters.category !== 'all') {
    filteredPosts = filteredPosts.filter(p => p.category === filters.category);
  }
  if (filters?.area) {
    filteredPosts = filteredPosts.filter(p => p.area === filters.area);
  }

  return filteredPosts;
}

export async function getUserPosts(userId: string) {
  const q = query(collection(db, 'posts'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map(docSnap => ({
    id: docSnap.id,
    ...docSnap.data(),
    createdAt: docSnap.data().createdAt?.toDate() || new Date()
  }));
}

export async function updatePostStatus(postId: string, status: 'active' | 'solved' | 'expired') {
  await updateDoc(doc(db, 'posts', postId), { status });
}

export async function deletePost(postId: string) {
  await deleteDoc(doc(db, 'posts', postId));
}

// ============ PITCH FUNCTIONS ============

export async function createPitch(data: {
  postId: string;
  userId: string;
  price: number;
  deliveryTime: string;
  message?: string;
  shopName?: string;
  location: {
    area: string;
    address?: string;
    mapsLink?: string;
    lat?: number;
    lng?: number;
  };
  isSeller: boolean;
}) {
  // Create pitch
  const pitchRef = await addDoc(collection(db, 'pitches'), {
    ...data,
    createdAt: Timestamp.now()
  });

  // Increment pitch count on post
  const postRef = doc(db, 'posts', data.postId);
  const postDoc = await getDoc(postRef);
  if (postDoc.exists()) {
    await updateDoc(postRef, {
      pitchCount: (postDoc.data().pitchCount || 0) + 1
    });
  }

  return pitchRef.id;
}

export async function getPitchesForPost(postId: string) {
  const q = query(collection(db, 'pitches'), where('postId', '==', postId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);

  const pitches = await Promise.all(
    snapshot.docs.map(async (docSnap) => {
      const data = docSnap.data();
      const userDoc = await getDoc(doc(db, 'users', data.userId));

      return {
        id: docSnap.id,
        ...data,
        user: userDoc.exists() ? userDoc.data() : null,
        createdAt: data.createdAt?.toDate() || new Date()
      };
    })
  );

  return pitches;
}

export async function getUserPitches(userId: string) {
  const q = query(collection(db, 'pitches'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map(docSnap => ({
    id: docSnap.id,
    ...docSnap.data(),
    createdAt: docSnap.data().createdAt?.toDate() || new Date()
  }));
}

// ============ STORAGE FUNCTIONS ============

export async function uploadImage(file: File, path: string): Promise<string> {
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file);
  return await getDownloadURL(storageRef);
}

// Export instances
export { auth, db, storage };
