import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// TODO: Replace with your actual Firebase configuration keys
// You can get these from the Firebase Console -> Project Settings -> General -> Your apps
const firebaseConfig = {
  apiKey: "AIzaSyChHATKH8ygDIsxijJ2UBt82nyYXppqOsI",

  authDomain: "lumofy-new-at-tool.firebaseapp.com",

  projectId: "lumofy-new-at-tool",

  storageBucket: "lumofy-new-at-tool.firebasestorage.app",

  messagingSenderId: "469517840079",

  appId: "1:469517840079:web:5995d93db97d248c0dd1ba"

};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;