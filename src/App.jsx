import React from 'react'
import Signup from './pages/Signup' 
import Signin from './pages/Signin' 


const App = () => {
  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      <div>
        <h2>Create an Account</h2>
        <Signup />
      </div>
      
      <hr /> {/* Simple line separator between forms */}
      
      <div>
        <h2>Welcome Back</h2>
        <Signin />
      </div>
    </div>
  )
}

export default App