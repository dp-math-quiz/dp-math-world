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
  "7": {
    "A": [
      { name: "Agrawal Nishka V.", pin: "4821" },
      { name: "Bankar Trisha H.", pin: "7394" },
      { name: "Dange Tirth G.", pin: "2158" },
      { name: "Deshmukh Saish S.", pin: "6047" },
      { name: "Gulwad Sairaj V.", pin: "8512" },
      { name: "Gondkar Harshwardhan", pin: "3964" },
      { name: "Gondkar Swaroop R.", pin: "5289" },
      { name: "Jadhav Mahi B.", pin: "1743" },
      { name: "Jain Kavy M.", pin: "9406" },
      { name: "Joglekar Kabir R.", pin: "3185" },
      { name: "Kuhile Shrihan V.", pin: "6720" },
      { name: "Lekurwale Tanishq C.", pin: "4953" },
      { name: "Lohade Manan Y.", pin: "8216" },
      { name: "Modi Girija T.", pin: "2639" },
      { name: "Nankar Arav V.", pin: "7504" },
      { name: "Sadaphal Riya G.", pin: "1892" },
      { name: "Salunkhe Kavya Y.", pin: "5437" },
      { name: "Solanki Avonika M.", pin: "9168" },
      { name: "Udawant Shlok S.", pin: "3075" }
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

  "8": {
    "A": [
      { name: "Bawake Rudra Raybhan", pin: "6419" },
      { name: "Dahale Chaitanya Mukund", pin: "2853" },
      { name: "Dahatonde Vedant Sandip", pin: "7920" },
      { name: "Desai Sai", pin: "4168" },
      { name: "Dusane Yug Nitin", pin: "9357" },
      { name: "Gami Suhani Bhavesh", pin: "1584" },
      { name: "Gondkar Rajnandini Sunil", pin: "5702" },
      { name: "Gondkar Tanvi Anil", pin: "8391" },
      { name: "Hon Ishan Prashant", pin: "3640" },
      { name: "More Aaradhya Keshav", pin: "7125" },
      { name: "Pawar Virat Anil", pin: "2948" },
      { name: "Shelke Udayraj Milind", pin: "6083" },
      { name: "Shinde Aaradhya Sachin", pin: "4571" },
      { name: "Singh Agastya Pratap", pin: "9824" },
      { name: "Talware Elena Raju", pin: "1369" },
      { name: "Tantak Shrihari Ganesh", pin: "5190" },
      { name: "Turakane Aaradhya Prasad", pin: "8742" },
      { name: "Turakane Shriharsh Yogesh", pin: "3206" },
      { name: "Vikhe Sanavi Ganesh", pin: "7615" }
    ],
"B": [
      { name: "Barhate Saish Ravindra", pin: "5832" },
      { name: "Bhange Radhika Mahesh", pin: "1497" },
      { name: "Gadekar Sanskruti Sagar", pin: "8620" },
      { name: "Gandhi Sanyam Sanjay", pin: "3914" },
      { name: "Gondkar Samarth Sadashiv", pin: "7256" },
      { name: "Gund Saishree Vasant", pin: "2408" },
      { name: "Hon Devyani Nilesh", pin: "6973" },
      { name: "Hon Saisha Prashant", pin: "4315" },
      { name: "Jamdhade Giriraj Pramod", pin: "9581" },
      { name: "Joshi Manva Amol", pin: "1764" },
      { name: "Kadu Rajveer Prashant", pin: "5029" },
      { name: "Kadu Tirtha Sayaji", pin: "8463" },
      { name: "Kale Rutuja Vasant", pin: "2195" },
      { name: "Kudhale Piyush Santosh", pin: "6748" },
      { name: "Katore Vrunda", pin: "3802" },
      { name: "Lokchandani Hritika", pin: "9137" },
      { name: "Mahole Hridhan Uday", pin: "4680" },
      { name: "Parondla Dhruv Raju", pin: "7329" },
      { name: "Raitani Pratham Sajith", pin: "1954" }
    ]
  },

  9: {
    "A": [{ name: "Student 1", pin: "9101" }],
    "B": [{ name: "Student 1", pin: "9201" }]
  },

  10: {
    "A": [{ name: "Student 1", pin: "1001" }]
  }
};