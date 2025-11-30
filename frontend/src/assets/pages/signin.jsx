import React from 'react'
import '../styles/signin.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

const Signin = () => {
const navigate = useNavigate();
async function submithandler(e) {
  e.preventDefault();
  
  const identifier = e.target.identifier.value;
  const password = e.target.password.value;
  
  try {
    const res = await axios.post(
      'http://localhost:3000/api/auth/user/signin',
      { identifier, password },
      { withCredentials: true }
    );

    console.log(res.data);

    
    localStorage.setItem("user", JSON.stringify(res.data.user));

    
    navigate('/');
  } catch (err) {
    console.error(err.response?.data || err.message);
    alert(err.response?.data?.message || "Something went wrong");
  }
}


  return (
    <>
    <div className='container'>
      <div className='box'>
        <div className='image'>
        <div className="logo-text">Instagram</div>
       </div>
        <form onSubmit={(e)=>{ submithandler(e)}}>
          
          <input type='text' placeholder='Enter Username Or Email' name='identifier'/>
          
          <input type='text' placeholder='Enter Password' name='password'/>
          <button id='signin-btn'>Sign In</button>

        </form>
        <div className="signup-link">
          Don't have an account? <a href="/user/signup">Sign Up</a>
        </div>

      </div>
      
    
    </div>
    </>
  )
}


export default Signin
