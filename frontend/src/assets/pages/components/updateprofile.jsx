import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/updateprofile.css';

const Updateprofile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [fullname, setFullname] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');

  
  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch("http://localhost:3000/api/user/me", {
        method: "GET",
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok && data.user) {
        setUser(data.user);
        setFullname(data.user.fullname);
        setUsername(data.user.username);
        setBio(data.user.bio || "");
      }
    };

    fetchUser();
  }, []);

 
  const handleSave = async () => {
    if (!user) return;

    const res = await fetch(`http://localhost:3000/api/user/${user._id}`, {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullname, username, bio }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Profile updated!");
      navigate("/ownprofile");
    } else {
      alert(data.message);
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <>
      <div className="sec">
        {/* HEADER */}
        <div className="s1">
          <h4 onClick={() => navigate('/ownprofile')} style={{ cursor: "pointer" }}>
            <i className="ri-arrow-left-line"></i>
          </h4>
          <h3>Edit profile</h3>
        </div>

        {/* Profile Image */}
        <div className="s2">
          {/* profile image */}
          <div className="n1">
            {user.profileImage ? (
              <img
                src={user.profileImage}
                alt="profile"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />
            ) : (
              <i
                className="ri-user-fill"
                style={{
                  fontSize: "70px",
                  color: "#fff",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  width: "100%",
                  height: "100%",
                }}
              ></i>
            )}
          </div>

          <div className="n2"></div>
        </div>

        <h5>Change profile picture</h5>

        {/* FORM */}
        <div className="s3">
          <form>
            <input
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              placeholder="fullname"
            />

            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="username"
            />

            <input
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="bio"
            />
          </form>
        </div>

       
        <div className="s4">
          <button onClick={() => navigate('/ownprofile')}>cancel</button>
          <button onClick={handleSave}>save</button>
        </div>
      </div>
    </>
  );
};

export default Updateprofile;
