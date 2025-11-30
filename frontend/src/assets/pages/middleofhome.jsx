import React, { useEffect, useState, useRef } from "react";
import "../styles/middleofhome.css";

const MiddleOfHome = () => {
  const [posts, setPosts] = useState([]);
  const videoRefs = useRef({});
  const lastTap = useRef(0);

  // ---------- SAFE JSON PARSE ----------
  let loggedInUser = null;
  try {
    const stored = localStorage.getItem("user");
    loggedInUser = stored ? JSON.parse(stored) : null;
  } catch (err) {
    console.error("Invalid JSON in localStorage for 'user'", err);
    loggedInUser = null;
  }

  const loggedInUserId = loggedInUser?._id || null;
  // --------------------------------------

  const togglePlay = (id) => {
    const v = videoRefs.current[id];
    if (!v) return;
    v.paused ? v.play() : v.pause();
  };

  const toggleLike = async (post) => {
    if (!loggedInUserId) return;

    const alreadyLiked = post.likes.includes(loggedInUserId);
    const url = alreadyLiked
      ? `http://localhost:3000/api/posts/${post._id}/unlike`
      : `http://localhost:3000/api/posts/${post._id}/like`;

    const res = await fetch(url, {
      method: "POST",
      credentials: "include",
    });

    if (!res.ok) return;

    setPosts((prev) =>
      prev.map((p) =>
        p._id === post._id
          ? {
              ...p,
              likes: alreadyLiked
                ? p.likes.filter((id) => id !== loggedInUserId)
                : [...p.likes, loggedInUserId],
            }
          : p
      )
    );
  };

  const handleDoubleTap = (post) => {
    const now = Date.now();
    const timeSince = now - lastTap.current;
    if (timeSince < 300) toggleLike(post);
    lastTap.current = now;
  };

  const toggleSave = async (post) => {
    if (!loggedInUserId) return;

    const alreadySaved = post.saved?.includes(loggedInUserId);

    const url = alreadySaved
      ? `http://localhost:3000/api/posts/${post._id}/unsave`
      : `http://localhost:3000/api/posts/${post._id}/save`;

    const res = await fetch(url, {
      method: "POST",
      credentials: "include",
    });

    if (!res.ok) return;

    setPosts((prev) =>
      prev.map((p) =>
        p._id === post._id
          ? {
              ...p,
              saved: alreadySaved
                ? p.saved.filter((id) => id !== loggedInUserId)
                : [...(p.saved || []), loggedInUserId],
            }
          : p
      )
    );
  };

  const addComment = async (postId, text) => {
    if (!text.trim()) return;

    const res = await fetch(
      `http://localhost:3000/api/posts/${postId}/comment`,
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      }
    );

    const data = await res.json();

    if (res.ok) {
      setPosts((prev) =>
        prev.map((p) =>
          p._id === postId
            ? { ...p, comments: [...p.comments, data.comment] }
            : p
        )
      );
    }
  };

  const toggleFollow = async (post) => {
    if (!post.postedBy?._id) return;

    const isFollowing = post.isFollowing;

    const url = isFollowing
      ? `http://localhost:3000/api/user/${post.postedBy._id}/unfollow`
      : `http://localhost:3000/api/user/${post.postedBy._id}/follow`;

    const res = await fetch(url, { method: "POST", credentials: "include" });
    if (!res.ok) return;

    setPosts((prev) =>
      prev.map((p) =>
        p._id === post._id ? { ...p, isFollowing: !isFollowing } : p
      )
    );
  };

  useEffect(() => {
    fetch("http://localhost:3000/api/allposts", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        const updatedPosts = data.map((post) => {
          const isFollowing = post.postedBy?.followers?.includes(loggedInUserId);
          return { ...post, isFollowing };
        });
        setPosts(updatedPosts);
      })
      .catch(() => {});
  }, [loggedInUserId]);

  return (
    <>
      {posts.map((post) => {
        const liked = post.likes.includes(loggedInUserId);
        const saved = post.saved?.includes(loggedInUserId);

        return (
          <div className="outer" key={post._id}>
            {/* TOP */}
            <div className="p1">
              {post.postedBy?.profilePicture ? (
                <img src={post.postedBy.profilePicture} alt="profile" />
              ) : (
                <i
                  className="ri-user-fill"
                  style={{
                    color: "grey",
                    fontSize: "30px",
                    backgroundColor: "#c0b5b5ff",
                    borderRadius: "50%",
                  }}
                ></i>
              )}

              <div className="username">
                {post?.postedBy?.username || "Unknown"}
              </div>

              <button
                style={{
                  padding: "3px 9px",
                  cursor: "pointer",
                  border: "none",
                  borderRadius: "5px",
                  marginLeft: "8px",
                  width: "90px",
                  backgroundColor: "grey",
                }}
                onClick={() => toggleFollow(post)}
              >
                {post.isFollowing ? "Following" : "Follow"}
              </button>

              <h4>
                <i className="ri-more-2-line"></i>
              </h4>
            </div>

            <div className="container1" onClick={() => handleDoubleTap(post)}>
              {post.image.endsWith(".mp4") ? (
                <video
                  className="post-video"
                  src={post.image}
                  ref={(el) => (videoRefs.current[post._id] = el)}
                  onClick={() => togglePlay(post._id)}
                  playsInline
                  muted
                />
              ) : (
                <img src={post.image} alt="post" />
              )}
            </div>

            <div style={{ marginLeft: 10, fontSize: "0.9rem" }}>
              {post.caption}
            </div>

            <div className="icons">
              <div className="part1">
                <h4 style={{ cursor: "pointer" }}>
                  <i
                    onClick={() => toggleLike(post)}
                    className={liked ? "ri-heart-fill" : "ri-heart-line"}
                    style={{ color: liked ? "red" : "black" }}
                  ></i>
                </h4>
                <h4>{post.likes.length}</h4>

                <h4>
                  <i className="ri-chat-1-line"></i>
                </h4>
                <h4>{post.comments.length}</h4>

                <h4>
                  <i className="ri-send-plane-line"></i>
                </h4>
              </div>

              <div className="part2">
                <h4 style={{ cursor: "pointer" }}>
                  <i
                    onClick={() => toggleSave(post)}
                    className={
                      saved ? "ri-bookmark-fill" : "ri-bookmark-line"
                    }
                  ></i>
                </h4>
              </div>
            </div>

            <div style={{ display: "flex", padding: "5px 10px" }}>
              <input
                type="text"
                placeholder="Add a comment..."
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  fontSize: "0.9rem",
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    addComment(post._id, e.target.value);
                    e.target.value = "";
                  }
                }}
              />
            </div>
          </div>
        );
      })}
    </>
  );
};

export default MiddleOfHome;
