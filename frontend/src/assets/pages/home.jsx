import React, { useEffect } from 'react'
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Topofhome from './topofhome'
import Middleofhome from './middleofhome'
import Bottomofhome from './bottomofhome'

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/auth/home", { withCredentials: true })
      .catch(() => {
        navigate("/user/signin");
      });
  }, []);

  return (
    <div>
      <Topofhome/>
      <Middleofhome/>
      <Bottomofhome/>
    </div>
  )
}

export default Home
