import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/topofhome.css";

const Topofhome = () => {
  const [stories, setStories] = useState([]);
  const [_, setError] = useState(null);
  const navigate = useNavigate();

  // ✅ SAFELY PARSE localStorage USER
  let loggedInUser = null;
  try {
    const stored = localStorage.getItem("user");
    loggedInUser = stored ? JSON.parse(stored) : null;
  } catch (err) {
    console.error("Invalid JSON in localStorage for 'user':", err);
    loggedInUser = null;
  }

  useEffect(() => {
    fetch("http://localhost:3000/api/stories", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setStories(data);
        } else {
          setStories([]);
          setError({ message: "Story has not uploaded" });
        }
      })
      .catch((err) => {
        console.log(err);
        setError({ message: "Failed to fetch stories" });
      });
  }, []);

  // GROUP STORIES BY USER
  const groupStoriesByUser = (stories) => {
    const grouped = {};
    stories.forEach((story) => {
      const userId = story.postedBy?._id;
      if (!grouped[userId]) {
        grouped[userId] = { user: story.postedBy, stories: [] };
      }
      grouped[userId].stories.push(story);
    });
    return Object.values(grouped);
  };

  const groupedStories = groupStoriesByUser(stories);

  const yourStoryGroup = groupedStories.find(
    (s) => s.user?._id === loggedInUser?._id
  );

  const otherStoryGroups = groupedStories.filter(
    (s) => s.user?._id !== loggedInUser?._id
  );

  const handleCreateStory = () => {
    navigate("/create-story");
  };

  const handleViewStory = (userId) => {
    navigate(`/story/${userId}`);
  };

  return (
    <>
      {/* TOP BAR */}
      <div className="p1">
        <div className="logo-text">Instagram</div>
        <div className="icons">
          <i className="ri-heart-line"></i>
          <i className="ri-send-plane-fill"></i>
        </div>
      </div>

      {/* STORY BAR */}
      <div className="stories">

        {/* YOUR STORY */}
        <div className="story">
          <div
            className="story-ring"
            onClick={() => {
              if (yourStoryGroup) {
                handleViewStory(loggedInUser?._id);
              } else {
                handleCreateStory();
              }
            }}
          >
            {yourStoryGroup ? (
              <img src={yourStoryGroup.stories[0].image} alt="your-story" />
            ) : loggedInUser?.avatar ? (
              <img src={loggedInUser.avatar} alt="you" />
            ) : (
              <div className="fallback-story-icon">
                <i className="ri-user-fill"></i>
              </div>
            )}

            <div
              className="add-icon"
              style={{ display: yourStoryGroup ? "none" : "flex" }}
              onClick={(e) => {
                e.stopPropagation();
                handleCreateStory();
              }}
            >
              +
            </div>
          </div>
          <h4>Your Story</h4>
        </div>

        {/* OTHER STORIES */}
        {otherStoryGroups.map((group) => (
          <div
            className="story"
            key={group.user._id}
            onClick={() => handleViewStory(group.user._id)}
            style={{ cursor: "pointer" }}
          >
            <div className="story-ring">
              <img src={group.stories[0].image} alt="user-story" />
            </div>
            <h4>{group.user.username}</h4>
          </div>
        ))}
      </div>
    </>
  );
};

export default Topofhome;
