import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/createpost.css"; 

const Createstory = () => {
  const navigate = useNavigate();

  const [caption, setCaption] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle file + preview
  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    if (selected) {
      setPreview(URL.createObjectURL(selected));
    }
  };

  // Submit story
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert("Please choose a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("caption", caption);  

    try {
      setLoading(true);

      const res = await fetch("http://localhost:3000/api/stories", {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        alert("Story Created Successfully");
        navigate("/");
      } else {
        alert(data.message || "Failed to create story");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="h3">
        <h3>Create Story</h3>
      </div>

      <div className="postcontainer">
        <form className="form" onSubmit={handleSubmit}>

          
          <input
            type="text"
            placeholder="Write caption..."
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />

         
          <input
            type="file"
            accept="image/*,video/*"
            onChange={handleFileChange}
          />

          
          {preview && (
            <div className="preview-box">
              {file.type.startsWith("video/") ? (
                <video src={preview} controls />
              ) : (
                <img src={preview} alt="preview" />
              )}
            </div>
          )}

          <button type="submit">
            {loading ? "Uploading..." : "Post Story"}
          </button>
        </form>
      </div>
    </>
  );
};

export default Createstory;
