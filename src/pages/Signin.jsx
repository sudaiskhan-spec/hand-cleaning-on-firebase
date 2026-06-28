import React, { useState } from 'react'
import { app } from '../components/firebase'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth' // FIXED: Capitalized 'A' in getAuth, and imported from 'firebase/auth'

const Signin = () => {
  // 🏢 PHASE 1: State (Memory) must be INSIDE the component
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // ⚡ PHASE 2: The Action function must be INSIDE the component
  const handleSignIn = async () => {
    try {
      const auth = getAuth(app); // FIXED: Capitalized 'A' in getAuth
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log('Signed in user:', userCredential.user);
      alert("Welcome back! Signed in successfully.");
    } catch (error) {
      console.error('Error signing in:', error.message);
      alert(`Sign in failed: ${error.message}`);
    }
  };

  // 🎨 PHASE 3: The Layout (UI)
  return (
    <div className="signin-page">   
      <label>Enter your email:</label>
      <input 
        type="email" 
        placeholder='enter email' 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label>Enter your password:</label>
      <input 
        type="password" 
        placeholder='enter password' 
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      
      <button onClick={handleSignIn}>Sign In</button>
    </div>
  );
};

export default Signin;