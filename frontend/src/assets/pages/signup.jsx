import React from 'react'
import '../styles/signup.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

const Signup = () => {
const navigate = useNavigate();
async function submithandler(e){
  e.preventDefault()
  const fullname=e.target.fullname.value
  const username=e.target.username.value
  const email=e.target.email.value
  const password=e.target.password.value
  
 try{
  const res=await axios.post('http://localhost:3000/api/auth/user/signup',{fullname,username,email,password},{ withCredentials: true });
 console.log(res.data)
 navigate('/')
 }
 catch(err){
  console.error(err.response?.data || err.message);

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
          <input type='text' placeholder='Enter Fullname' name='fullname'/>
          <input type='text' placeholder='Enter Username' name='username'/>
          <input type='text' placeholder='Enter Email' name='email'/>
          <input type='text' placeholder='Enter Password' name='password'/>
          <button id='signup-btn'>Sign Up</button>

        </form>
        <div className="signin-link">
          Already have an account? <a href="/user/signin">Sign in</a>
        </div>

      </div>
      
    
    </div>
    </>
  )
}


export default Signup 