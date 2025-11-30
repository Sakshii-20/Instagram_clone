const Post = require("../models/post.model");
const cloudinary = require("../config/cloudinary");
const User = require("../models/user.model");
async function createPost(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "File is required" });
    }

    
    const resourceType = req.file.mimetype.startsWith("video/") ? "video" : "image";

  
    const result = await cloudinary.uploader.upload(req.file.path, {
      resource_type: resourceType,
    });

    
    const newPost = await Post.create({
      caption: req.body.caption || "",
      image: result.secure_url, 
      postedBy: req.user._id,
    });

    res.status(201).json(newPost);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}


async function getAllPosts(req, res) {
  try {
    
    const posts = await Post.find()
      .populate("postedBy", "username profilePicture") 
      .populate("comments.user", "username profilePicture") 
      .sort({ createdAt: -1 }); 

    res.status(200).json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}
async function getSinglePost(req, res) {
  try {
    const postId = req.params.id.trim();

    const post = await Post.findById(postId)
      .populate("postedBy", "username profilePicture")
      .populate("comments.user", "username profilePicture");

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}
async function likePost(req, res) {
  try {
    const postId = req.params.id.trim();
    const userId = req.user._id;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    
    if (post.likes.includes(userId)) {
      return res.status(400).json({ message: "Already liked this post" });
    }

    post.likes.push(userId);
    await post.save();

    res.status(200).json({ message: "Post liked", likesCount: post.likes.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}

async function unlikePost(req, res) {
  try {
    const postId = req.params.id.trim();
    const userId = req.user._id;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    
    if (!post.likes.includes(userId)) {
      return res.status(400).json({ message: "You haven't liked this post" });
    }

    post.likes = post.likes.filter((id) => id.toString() !== userId.toString());
    await post.save();

    res.status(200).json({ message: "Post unliked", likesCount: post.likes.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}

async function addComment(req, res) {
  try {
    const postId = req.params.id.trim();
    const userId = req.user._id;
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ message: "Comment text is required" });
    }

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comment = {
      user: userId,
      text,
      createdAt: new Date(),
    };

    post.comments.push(comment);
    await post.save();

    res.status(201).json({ message: "Comment added", comment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}

async function deleteComment(req, res) {
  try {
    const postId = req.params.id.trim();
    const commentId = req.params.cid.trim();
    const userId = req.user._id.toString();

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comment = post.comments.id(commentId);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    
    if (comment.user.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized: You can delete only your own comment" });
    }

    comment.deleteOne(); 
    await post.save();

    res.status(200).json({ message: "Comment deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}


async function savePost(req, res) {
  try {
    const postId = req.params.id.trim();
    const userId = req.user._id;

    const user = await User.findById(userId);

    if (!user.savedPosts.includes(postId)) {
      user.savedPosts.push(postId);
      await user.save();
    } else {
      return res.status(400).json({ message: "Post already saved" });
    }

    res.status(200).json({ message: "Post saved successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}

async function unsavePost(req, res) {
  try {
    const postId = req.params.id.trim();
    const userId = req.user._id;

    const user = await User.findById(userId);

    if (!user.savedPosts.includes(postId)) {
      return res.status(400).json({ message: "Post not in saved list" });
    }

    user.savedPosts = user.savedPosts.filter(
      (id) => id.toString() !== postId
    );

    await user.save();

    res.status(200).json({ message: "Post removed from saved list" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}
const deletePost = async (req, res) => {
  try {
    const postId = req.params.id.trim();
    const userId = req.user._id.toString();

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.postedBy.toString() !== userId) {
      return res.status(403).json({ message: "You can delete only your own post" });
    }

    await post.deleteOne();

    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong", error });
  }
};


module.exports = { createPost,getAllPosts,getSinglePost,likePost,unlikePost,addComment,deleteComment,savePost,unsavePost,deletePost};
