// config.js - Central Configuration for DP_MATH_QUIZ

const TEACHER_PROFILE = {
  portalName: "DP_MATH_QUIZ",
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

// Registered Class Rosters with Individual 4-Digit Security PINs
const STUDENT_ROSTER = {
  7: {
    "A": [
      { name: "Student 1", pin: "7101" },
      { name: "Student 2", pin: "7102" }
    ],
    "B": [
      { name: "Bhalgat Shravan", pin: "7142" },
      { name: "Bhutada Dnyanesh", pin: "7829" },
      { name: "Doshi Kalpak", pin: "7415" },
      { name: "Gholap Krushna", pin: "7631" },
      { name: "Gondkar Anvi", pin: "7384" },
      { name: "Gondakar Rajwardhan", pin: "7852" },
      { name: "Jadhav Shon", pin: "7719" },
      { name: "Jain Achira", pin: "7163" },
      { name: "Kote Aarohi", pin: "7528" },
      { name: "Kote Vibhuti", pin: "7934" },
      { name: "Kulkarni Swara", pin: "7481" },
      { name: "Mali Rudransh", pin: "7762" },
      { name: "Pangarhane Archit", pin: "7590" },
      { name: "Sanyam Kumar", pin: "7913" },
      { name: "Shetty Saishka", pin: "7246" },
      { name: "Shinde Dhanashree", pin: "7685" },
      { name: "Shinde Shriram", pin: "7871" },
      { name: "Urade Advit", pin: "7614" },
      { name: "Deshmukh Anagh", pin: "7059" }
    ]
  },

  8: {
    "A": [{ name: "Student 1", pin: "8101" }],
    "B": [{ name: "Student 1", pin: "8201" }]
  },

  9: {
    "A": [{ name: "Student 1", pin: "9101" }],
    "B": [{ name: "Student 1", pin: "9201" }]
  },

  10: {
    "A": [{ name: "Student 1", pin: "1001" }]
  }
};