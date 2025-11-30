import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/profile.css';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all'); 
  const navigate = useNavigate();
  const [currentUserId, setCurrentUserId] = useState(null); 
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/user/me', {
          method: 'GET',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
        });
        const data = await res.json();
        if (res.ok && data.user) {
          setProfile(data.user);
          setPosts(data.posts || []);
          setFilteredPosts(data.posts || []);
          setCurrentUserId(data.user._id);
        } else {
          console.error(data.message || 'Failed to fetch profile');
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    if (tab === 'all') setFilteredPosts(posts);
    else if (tab === 'video')
      setFilteredPosts(posts.filter((p) => p.type === 'video'));
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      const res = await fetch(`http://localhost:3000/api/post/${postId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        const updatedPosts = posts.filter((p) => p._id !== postId);
        setPosts(updatedPosts);
        setFilteredPosts(
          updatedPosts.filter((p) => (activeTab === 'video' ? p.type === 'video' : true))
        );
      } else {
        alert(data.message || 'Failed to delete post');
      }
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!profile) return <p>Profile not found.</p>;

  return (
    <div className="container3">
      {/* NAV */}
      <div className="t1">
        <div className="nav">
          <div className="one">
            <h4><i className="ri-lock-line"></i></h4>
            <h4>{profile.username}</h4>
          </div>
          <div className="two">
            <h4><i className="ri-threads-line"></i></h4>
            <h4><i className="ri-add-box-line"></i></h4>
            <h4>
              <i
                className="ri-menu-fill"
                onClick={() => setShowMenu(!showMenu)}
                style={{ cursor: "pointer" }}
              ></i>
            </h4>
            {showMenu && (
              <div className="profile-menu">
                <button
                  onClick={async () => {
                    try {
                      await fetch("http://localhost:3000/api/user/logout", {
                        method: "GET",
                        credentials: "include",
                      });
                      localStorage.removeItem("user");
                      navigate("/user/signin");
                    } catch (err) {
                      console.error("Logout failed", err);
                    }
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* PROFILE IMAGE & STATS */}
      <div className="t2">
        <div className="profile-img">
          {profile.profileImage ? (
            <img src={profile.profileImage} alt="profile" />
          ) : (
            <i
              className="ri-user-fill"
              style={{
                fontSize: '70px',
                color: '#ccc',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '95px',
                height: '95px',
                borderRadius: '50%',
                backgroundColor: '#f0f0f0',
              }}
            ></i>
          )}
        </div>
        <div className="n">
          <div className="uname">
            <h3>{profile.fullname}</h3>
          </div>
          <div className="texts">
            <div className="text1">
              <h5>{posts.length}</h5>
              <h5>posts</h5>
            </div>
            <div className="text2">
              <h5>{profile.followers?.length || 0}</h5>
              <h5>followers</h5>
            </div>
            <div className="text3">
              <h5>{profile.following?.length || 0}</h5>
              <h5>following</h5>
            </div>
          </div>
        </div>
      </div>

      {/* BIO & BUTTONS */}
      <div className="t3">
        <div className="bio">
          <p>{profile.bio || 'No bio added yet.'}</p>
          <h3><i className="ri-threads-line"></i> {profile.username}</h3>
        </div>
        <div className="buttons">
          <button onClick={() => navigate('/editprofile')}>Edit profile</button>
          <button>Share profile</button>
          <button id="ic"><i className="ri-user-add-line"></i></button>
        </div>
      </div>

      {/* HIGHLIGHTS */}
      <div className="t4">
        <div className="highlights">
          <i className="ri-add-large-fill"></i>
        </div>
        <h5>new</h5>
      </div>

      {/* POSTS SECTION */}
      <div className="t5">
        <div className="p1" style={{ marginBottom: '5px' }}>
          <h4
            onClick={() => handleTabClick('all')}
            style={{ cursor: 'pointer', color: activeTab === 'all' ? 'black' : '#888', marginBottom: '0px' }}
          >
            <i className="ri-grid-fill"></i>
          </h4>
          <h4
            onClick={() => handleTabClick('video')}
            style={{ cursor: 'pointer', color: activeTab === 'video' ? 'black' : '#888' }}
          >
            <i className="ri-video-line"></i>
          </h4>
          <h4>
            <i className="ri-contacts-line"></i>
          </h4>
        </div>

        <hr className="grey-line" />

        {/* Posts Grid */}
        {filteredPosts.length > 0 ? (
          <div className="p2 profile-post-grid">
            {filteredPosts.map((post) => (
              <div
                key={post._id}
                className="post-item"
                style={{ position: 'relative' }}
              >
                {post.type === 'video' ? (
                  <div>
                    <video
                      src={post.image}
                      controls
                      style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '5px' }}
                    />
                    {post.caption && <p className="caption">{post.caption}</p>}
                  </div>
                ) : (
                  <div>
                    <img
                      src={post.image}
                      alt={post.caption}
                      style={{ width: '100%', borderRadius: '5px' }}
                    />
                    {post.caption && <p className="caption">{post.caption}</p>}
                  </div>
                )}

                {/* Delete button */}
                {post.postedBy._id === currentUserId && (
                  <button
                    onClick={() => handleDeletePost(post._id)}
                    style={{
                      position: 'absolute',
                      bottom: '5px',
                      right: '5px',
                      background: 'rgba(255,0,0,0.7)',
                      border: 'none',
                      color: 'white',
                      padding: '2px 6px',
                      borderRadius: '50%',
                      fontSize: '14px',
                      cursor: 'pointer',
                    }}
                  >
                    <i className="ri-delete-bin-6-line"></i>
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p style={{ textAlign: 'center', marginTop: '20px', color: '#555', fontWeight: '750', fontSize: '22px' }}>
            Has not posted anything yet
          </p>
        )}
      </div>
    </div>
  );
};

export default Profile;
