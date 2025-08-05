import { initializeApp } from 'firebase/app';

import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCNf8ZHWPYleFbccYFKdP78NxYxDBcj0G4',
  authDomain: 'todo-42bfd.firebaseapp.com',
  projectId: 'todo-42bfd',
  storageBucket: 'todo-42bfd.firebasestorage.app',
  messagingSenderId: '560343642895',
  appId: '1:560343642895:web:f73f621f2a80f1d959447a',
};

const app = initializeApp(firebaseConfig);

 const db = getFirestore(app);

 export default db