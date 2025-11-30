const User = require('../models/user.model');
const Post = require('../models/post.model');




const getUserProfile = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

  
    const mongoose = require("mongoose");
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid User ID" });
    }

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const posts = await Post.find({ postedBy: userId }).sort({ createdAt: -1 });

    res.status(200).json({ status: "success", user, posts });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const updateUserProfile = async (req, res) => {
  try {
    const userId = req.params.id.trim();

    if (req.user._id.toString() !== userId) {
      return res.status(403).json({ message: "You can update only your own profile" });
    }

    const { fullname, username, bio } = req.body;
    const updatedData = {};

    if (fullname) updatedData.fullname = fullname;
    if (username) updatedData.username = username;
    if (bio) updatedData.bio = bio;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      updatedData,
      { new: true }
    ).select("-password -email");

    res.status(200).json({
      message: "Profile updated successfully",
      user: updatedUser
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong", error });
  }
};

const followUser = async (req, res) => {
  try {
    const targetUserId = req.params.id.trim();
    const loggedInUserId = req.user._id.toString();

    if (loggedInUserId === targetUserId) {
      return res.status(400).json({ message: "You cannot follow yourself" });
    }

    const targetUser = await User.findById(targetUserId);
    const loggedInUser = await User.findById(loggedInUserId);

    if (!targetUser) {
      return res.status(404).json({ message: "User to follow not found" });
    }

    if (loggedInUser.following.includes(targetUserId)) {
      return res.status(400).json({ message: "You are already following this user" });
    }

    loggedInUser.following.push(targetUserId);
    targetUser.followers.push(loggedInUserId);

    await loggedInUser.save();
    await targetUser.save();

    res.status(200).json({
      message: `You are now following ${targetUser.username}`,
      following: loggedInUser.following,
      followersCount: targetUser.followers.length
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong", error });
  }
};

const unfollowUser = async (req, res) => {
  try {
    const targetUserId = req.params.id.trim();
    const loggedInUserId = req.user._id.toString();

    if (loggedInUserId === targetUserId) {
      return res.status(400).json({ message: "You cannot unfollow yourself" });
    }

    const targetUser = await User.findById(targetUserId);
    const loggedInUser = await User.findById(loggedInUserId);

    if (!targetUser) {
      return res.status(404).json({ message: "User to unfollow not found" });
    }

    if (!loggedInUser.following.includes(targetUserId)) {
      return res.status(400).json({ message: "You are not following this user" });
    }

    loggedInUser.following = loggedInUser.following.filter(id => id.toString() !== targetUserId);
    targetUser.followers = targetUser.followers.filter(id => id.toString() !== loggedInUserId);

    await loggedInUser.save();
    await targetUser.save();

    res.status(200).json({
      message: `You have unfollowed ${targetUser.username}`,
      following: loggedInUser.following,
      followersCount: targetUser.followers.length
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong", error });
  }
};


const getSavedPosts = async (req, res) => {
  try {
    const userId = req.params.id.trim();

    const user = await User.findById(userId).populate(
      "savedPosts",
      "caption image postedBy"
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user.savedPosts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong", error });
  }
};





module.exports = {
  getUserProfile,
  updateUserProfile,
  followUser,
  unfollowUser,
  getSavedPosts
};
