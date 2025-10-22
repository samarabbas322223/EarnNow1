const firebaseConfig = {
  apiKey: "AIzaSyDY43tH81Jl7n-4WkVS4KBhS5AcEXxNF5k",
  authDomain: "earnnow-5a2fa.firebaseapp.com",
  projectId: "earnnow-5a2fa",
  storageBucket: "earnnow-5a2fa.firebasestorage.app",
  messagingSenderId: "724065435177",
  appId: "1:724065435177:web:48853044be5b0bedd32638"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore
const auth = firebase.auth();
const db = firebase.firestore();