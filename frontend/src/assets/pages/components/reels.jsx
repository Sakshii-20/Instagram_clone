import React, { useState, useRef, useEffect } from "react";
import "../../styles/reels.css"; 

const Reels = ({ posts = [] }) => {
  const [loggedInUserId, setLoggedInUserId] = useState(null);

 
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user?._id) setLoggedInUserId(user._id);
  }, []);

  const videoPosts = posts.filter((post) => post.image.endsWith(".mp4"));

  return (
    <div className="allreels">
      {videoPosts.length > 0 ? (
        videoPosts.map((post, index) => (
          <ReelItem
            key={post._id || index}
            post={post}
            loggedInUserId={loggedInUserId}
          />
        ))
      ) : (
        <p style={{ color: "white", textAlign: "center" }}>No videos to show</p>
      )}
    </div>
  );
};

const ReelItem = ({ post, loggedInUserId }) => {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [likes, setLikes] = useState(post.likes || []);
  const [comments, setComments] = useState(post.comments || []);
  const [showComments, setShowComments] = useState(false);
  const lastTap = useRef(0);

  const liked = likes.includes(loggedInUserId);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setPaused(false);
    } else {
      videoRef.current.pause();
      setPaused(true);
    }
  };

  const toggleLike = async () => {
    const alreadyLiked = likes.includes(loggedInUserId);
    const url = alreadyLiked
      ? `http://localhost:3000/api/posts/${post._id}/unlike`
      : `http://localhost:3000/api/posts/${post._id}/like`;

    const res = await fetch(url, { method: "POST", credentials: "include" });
    if (!res.ok) return;

    setLikes((prev) =>
      alreadyLiked
        ? prev.filter((id) => id !== loggedInUserId)
        : [...prev, loggedInUserId]
    );
  };

  const handleDoubleTap = () => {
    const now = Date.now();
    const timeSince = now - lastTap.current;
    if (timeSince < 300) toggleLike();
    lastTap.current = now;
  };

  const addComment = async (text) => {
    if (!text.trim()) return;

    const res = await fetch(
      `http://localhost:3000/api/posts/${post._id}/comment`,
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      }
    )

    const data = await res.json();
    if (res.ok) setComments((prev) => [...prev, data.comment]);
  };

  return (
    
    <div className="reel" onClick={handleDoubleTap}>
      <h3 style={{marginLeft:'160px'}}>Reels</h3>
      <video
        ref={videoRef}
        src={post.image}
        autoPlay
        loop
        muted
        className="reel-video"
        onClick={togglePlay}
        playsInline
      />

      {paused && (
        <div className="pause-icon-overlay">
          <i className="ri-pause-line"></i>
        </div>
      )}

     
      <div className="bottom">
        <div className="user">
          {post.postedBy?.profilePicture ? (
            <img
              src={post.postedBy.profilePicture}
              alt={post.postedBy?.username || "Unknown"}
            />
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
          <h4>{post.postedBy?.username || "Unknown"}</h4>
          <button>Follow</button>
        </div>
        <h3 className="reel-caption">{post.caption || ""}</h3>
      </div>

     
      <div className="right">
        <div className="like">
          <h4
            className="like-icon icon"
            onClick={(e) => {
              e.stopPropagation();
              toggleLike();
            }}
          >
            <i
              className={liked ? "ri-heart-fill" : "ri-heart-line"}
              style={{ color: liked ? "red" : "white" }}
            ></i>
          </h4>
          <h6>{likes.length}</h6>
        </div>

        <div className="comment">
          <h4
            className="comment-icon icon"
            onClick={(e) => {
              e.stopPropagation();
              setShowComments(!showComments);
            }}
          >
            <i className="ri-chat-3-line"></i>
          </h4>
          <h6>{comments.length}</h6>
        </div>

        <div className="share">
          <h4 className="share-icon icon">
            <i className="ri-share-forward-line"></i>
          </h4>
          <h6>0</h6>
        </div>
        <div className="menu">
          <h4 className="menu-icon icon">
            <i className="ri-more-2-fill"></i>
          </h4>
        </div>
      </div>

     
      {showComments && (
        <div
          className="comments-modal"
          onClick={(e) => e.stopPropagation()}
        >
          <h4>Comments</h4>
          <div className="comments-list">
            {comments.length > 0 ? (
              comments.map((c, idx) => (
                <p key={idx}>
                  <strong>{c.postedBy?.username || "Unknown"}:</strong>{" "}
                  {c.text}
                </p>
              ))
            ) : (
              <p>No comments yet</p>
            )}
          </div>
          <input
            type="text"
            placeholder="Add a comment..."
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addComment(e.target.value);
                e.target.value = "";
              }
            }}
          />
          <button onClick={() => setShowComments(false)}>Close</button>
        </div>
      )}
    </div>
  );
};

export default Reels;
