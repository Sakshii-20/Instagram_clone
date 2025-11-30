import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const StoryView = () => {
  const { userId } = useParams();
  const [stories, setStories] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
  const fetchStories = async () => {
    try {
      const res = await fetch(`http://localhost:3000/api/stories/user/${userId}`, {
        credentials: "include",
      });
      const data = await res.json();
      setStories(data);
    } catch (err) {
      console.error(err);
    }
  };
  fetchStories();
}, [userId]);


  if (stories.length === 0) return <p>No stories found.</p>;

  const currentStory = stories[currentIndex];

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      navigate(-1); 
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="story-view-container" style={styles.container}>
     <button 
  style={{
    position: "absolute",
    top: "20px",
    right: "20px",
    fontSize: "24px",
    color: "#000", 
    background: "none",
    border: "none",
    cursor: "pointer",
  }} 
  onClick={() => navigate(-1)}
>
  ✕
</button>

      {currentStory && (
        <div style={styles.storyWrapper}>
          <img
            src={currentStory.image}
            alt={currentStory.caption}
            style={styles.image}
            onClick={handleNext} 
          />
          {currentStory.caption && <p style={styles.caption}>{currentStory.caption}</p>}
          {currentIndex > 0 && (
            <button style={{ ...styles.navBtn, left: "10px" }} onClick={handlePrev}>‹</button>
          )}
          {currentIndex < stories.length - 1 && (
            <button style={{ ...styles.navBtn, right: "10px" }} onClick={handleNext}>›</button>
          )}
        </div>
      )}
    </div>
  );
};


const styles = {
  container: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    flexDirection: "column",
  },
  closeBtn: {
    position: "absolute",
    top: "20px",
    right: "20px",
    fontSize: "24px",
    color: "#fff",
    background: "none",
    border: "none",
    cursor: "pointer",
  },
  storyWrapper: {
    position: "relative",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "60vh",
    objectFit: "cover",
    cursor: "pointer",
    borderRadius: "10px",
  },
  caption: {
    color: "#000",
    marginTop: "10px",
    
  },
  navBtn: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: "36px",
    color: "#fff",
    background: "#111",
    border: "none",
    borderRadius: "50%",
    width: "50px",
    height: "50px",
    cursor: "pointer",
  },


};

export default StoryView;
