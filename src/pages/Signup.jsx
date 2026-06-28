import React, { useState } from 'react'
import { app } from '../components/firebase'
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth'

const auth = getAuth(app)

const Signup = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // This function triggers when the user clicks the Sign Up button
  const handleCreateUser = () => {
    if (!email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        console.log("User successfully created:", userCredential.user);
        alert("Account created successfully!");
        
        // Optional: Clear the input fields after successful registration
        setEmail('');
        setPassword('');
      })
      .catch((error) => {
        console.error("Firebase Auth Error:", error.code, error.message);
        alert(`Failed to create account: ${error.message}`);
      });
  }

  return (
    <div className="signup-page">
      <label>
        Email:
        <input 
          type="email" 
          placeholder='signup@example.com' 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label>
        Password:
        <input 
          type="password" 
          placeholder='password' 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      {/* FIXED: Attached our handleCreateUser function to the onClick event */}
      <button onClick={handleCreateUser}>Sign Up</button>
    </div>
  )
}

export default Signup