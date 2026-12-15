// config.js - Central Configuration for DP MATH WORLD

const TEACHER_PROFILE = {
  portalName: "DP MATH WORLD",
  portalTagline: "Secondary Mathematics Assessment Portal • Grades 7–10",
  gradeCoverage: "Grades 7–10",

  // Teacher Credentials & Bottom-Left Profile Dock
  name: "Dibin P Haridas",
  designation: "TGT Mathematics",
  school: "Sanjivani International School",
  subject: "Mathematics",
  address: "Survey no. 472 Pimpalwadi Rui Shiv Road, Pimpalwadi Rd, At, Shirdi, Maharashtra 423109",
  contactNumber: "+91 9747955576",

  // Verified Social Links
  instagramUrl: "https://www.instagram.com/dp_math_world?stkn=MW5jbHdieG1ldzlkdQ%3D%3D&utm_source=qr",
  youtubeUrl: "https://youtube.com/@dpworldofficial?si=KbKgaOme7OjDMcDr",

  // Photo placeholder: e.g. "images/dibin.jpg" or leave "" for avatar
  photoUrl: "",

  // Private Passcodes
  adminPassword: "D@P955576",
  teacherPassword: "maths2026"
};

// Firebase Configuration (dp-math-world)
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAAIVwiS-bAIBUzq_LMjqjsdyWaZ14KD8k",
  authDomain: "dp-math-world.firebaseapp.com",
  projectId: "dp-math-world",
  storageBucket: "dp-math-world.firebasestorage.app",
  messagingSenderId: "652284697801",
  appId: "1:652284697801:web:304a7f55d33fe7757d0118"
};

// Registered Class Rosters (Synced with Firebase Firestore)
const STUDENT_ROSTER = {};
