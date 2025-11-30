import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/bottomofhome.css";

const Bottomofhome = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [profile, setProfile] = useState({});

  if (location.pathname === "/user/signup" || location.pathname === "/user/signin") {
    return null;
  }

  const handleHomeClick = () => navigate("/");
  const handleReelsClick = () => navigate("/reels");
  const handleProfileClick = () => navigate("/ownprofile");
  const handleCreatePost = () => navigate("/create-post");

  
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/user/me", {
          credentials: "include",
        });

        if (!res.ok) {
          console.error("Failed to fetch profile");
          return;
        }

        const data = await res.json();
        setProfile(data.user || {});
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, []);

  return (
    <div className="container2">
      <div className="bottom-icons">
        <h4 onClick={handleHomeClick} style={{ cursor: "pointer" }}>
          <i className="ri-home-4-fill"></i>
        </h4>

        <h4>
          <i className="ri-search-line"></i>
        </h4>

        <h4 onClick={handleCreatePost} style={{ cursor: "pointer" }}>
          <i className="ri-add-box-line"></i>
        </h4>

        <h4 onClick={handleReelsClick} style={{ cursor: "pointer" }}>
          <i className="ri-video-line"></i>
        </h4>

        <div className="profile-img" onClick={handleProfileClick} style={{ cursor: "pointer" }}>
          {profile.profilePicture ? (
            <img src={profile.profilePicture} alt="profile" />
          ) : (
            <i
              className="ri-user-fill"
              style={{
                fontSize: "30px",
                color: "#ccc",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "35px",
                height: "35px",
                borderRadius: "50%",
                backgroundColor: "#f0f0f0",
              }}
            ></i>
          )}
        </div>
      </div>
    </div>
  );
};

export default Bottomofhome;
