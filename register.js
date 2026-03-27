// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js"; // Corrected import

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBDhLXLyBHxUqBW0DbzT5-St2rsURzFgL4",
  authDomain: "login-database-14c7e.firebaseapp.com",
  projectId: "login-database-14c7e",
  storageBucket: "login-database-14c7e.firebasestorage.app",
  messagingSenderId: "208214205939",
  appId: "1:208214205939:web:20eee51c12b5caf2225e86"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Get references to the input fields and the submit button
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const submitButton = document.getElementById('submit');

// Add event listener for the submit button
submitButton.addEventListener("click", function(event) {
  event.preventDefault(); // Prevent the default form submission

  // Get the values from the input fields
  const email = emailInput.value;
  const password = passwordInput.value;

  // Create a new user with email and password
  createUserWithEmailAndPassword(auth, email, password) // Correct function name
    .then((userCredential) => {
      // Signed up 
      const user = userCredential.user;
      alert("Registration successful! User ID: " + user.uid);
      
      // Redirect to the login page after successful registration
      window.location.href = "index.html"; // Redirect to index.html
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      alert("Error: " + errorMessage);
    });
});