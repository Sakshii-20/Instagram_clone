const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const auth = require('../middlewares/authmiddleware');
const User = require('../models/user.model');
const Post = require('../models/post.model');




// GET LOGGED-IN USER PROFILE
// GET /api/user/me
// Access: Logged-in user only
router.get('/user/me', auth.authusermiddleware, async (req, res) => {
    try {
        if (!req.user?._id) {
            return res.status(400).json({ message: "Invalid User ID" });
        }

        const userId = req.user._id;
        const user = await User.findById(userId).select("-password");
        const posts = await Post.find({ postedBy: userId }).sort({ createdAt: -1 });

        res.status(200).json({
            status: "success",
            user,
            posts
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Something went wrong", error: err.message });
    }
    });
router.get('/user/:id', auth.authusermiddleware, userController.getUserProfile);
// ============================
// UPDATE OWN PROFILE
// PUT /api/user/:id
// Update logged-in user's profile info (fullname, username, bio)
// Email cannot be updated
// Access: Only the profile owner
// ============================
router.put('/user/:id', auth.authusermiddleware, userController.updateUserProfile);

// ============================
// FOLLOW USER
// POST /api/user/:id/follow
// Logged-in user follows another user
// Access: Logged-in user
// ============================
router.post('/user/:id/follow', auth.authusermiddleware, userController.followUser);

// ============================
// UNFOLLOW USER
// POST /api/user/:id/unfollow
// Logged-in user unfollows another user
// Access: Logged-in user
// ============================
router.post('/user/:id/unfollow', auth.authusermiddleware, userController.unfollowUser);

// ============================
// GET SAVED POSTS
// GET /api/user/:id/saved
// Fetch all posts saved by a user
// Access: Only the user themselves
// ============================
router.get('/user/:id/saved', auth.authusermiddleware, userController.getSavedPosts);

module.exports = router;
