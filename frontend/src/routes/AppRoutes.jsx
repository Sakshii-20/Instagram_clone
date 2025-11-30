import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Signup from "../assets/pages/signup";
import Signin from "../assets/pages/signin";
import Home from "../assets/pages/home";
import Reels from "../assets/pages/components/reels";
import Bottomofhome from "../assets/pages/bottomofhome";
import Profile from "../assets/pages/components/profile";
import Editprofile from "../assets/pages/components/updateprofile";
import Createpost from "../assets/pages/components/createpost";
import Createstory from "../assets/pages/components/createstory";
import StoryView from "../assets/pages/components/StoryView";


const AppRoutes = () => {
  return (
    <Router>
      <RoutesWrapper />
    </Router>
  );
};

const RoutesWrapper = () => {
  const location = useLocation();
  const [posts, setPosts] = useState([]);

  
  useEffect(() => {
    fetch("http://localhost:3000/api/allposts", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <Routes>
        <Route path="/user/signup" element={<Signup />} />
        <Route path="/user/signin" element={<Signin />} />
        <Route path="/" element={<Home posts={posts} />} />
        <Route path="/reels" element={<Reels posts={posts} />} />
        <Route path="/ownprofile" element={<Profile/>}></Route>
        <Route path="/editprofile" element={<Editprofile/>}></Route>
        <Route path="/create-post" element={<Createpost/>}></Route>
        <Route path="/create-story" element={<Createstory/>}></Route>
        <Route path="/story/:userId" element={<StoryView />} ></Route>


      </Routes>

      {location.pathname !== "/user/signup" && location.pathname !== "/user/signin" && (
        <Bottomofhome />
      )}
    </>
  );
};

export default AppRoutes;
