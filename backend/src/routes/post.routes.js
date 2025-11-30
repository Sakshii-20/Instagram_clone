const express = require('express');
const router = express.Router();
const postController = require('../controllers/post.controller');
const auth = require('../middlewares/authmiddleware');
const upload = require('../middlewares/multer');

// ============================
// CREATE POST
// POST /api/createpost
// Requires: image/video file and optional caption
// Access: Logged-in user
// ============================
router.post(
  "/createpost",
  auth.authusermiddleware,
  upload.single("file"),
  postController.createPost
);


// GET SINGLE POST
// GET /api/posts/:id
// Returns a single post by its ID
// Access: Logged-in user
// ============================
router.get("/posts/:id", auth.authusermiddleware, postController.getSinglePost);

// ============================
// GET ALL POSTS (FEED)
// GET /api/allposts
// Returns all posts (for feed)
// Access: Logged-in user
// ============================
router.get("/allposts", auth.authusermiddleware, postController.getAllPosts);

// ============================
// LIKE POST
// POST /api/posts/:id/like
// Add a like to a post
// Access: Logged-in user
// ============================
router.post("/posts/:id/like", auth.authusermiddleware, postController.likePost);

// ============================
// UNLIKE POST
// POST /api/posts/:id/unlike
// Remove like from a post
// Access: Logged-in user
// ============================
router.post("/posts/:id/unlike", auth.authusermiddleware, postController.unlikePost);

// ============================
// ADD COMMENT
// POST /api/posts/:id/comment
// Body: { text: "your comment" }
// Adds a comment to the post
// Access: Logged-in user
// ============================
router.post("/posts/:id/comment", auth.authusermiddleware, postController.addComment);

// ============================
// DELETE COMMENT
// DELETE /api/posts/:id/comment/:cid
// Deletes a specific comment (cid) on a post
// Only comment owner can delete
// Access: Logged-in user
// ============================
router.delete("/posts/:id/comment/:cid", auth.authusermiddleware, postController.deleteComment);

// ============================
// SAVE POST
// POST /api/posts/:id/save
// Saves a post to the user's saved list
// Access: Logged-in user
// ============================
router.post("/posts/:id/save", auth.authusermiddleware, postController.savePost);

// ============================
// UNSAVE POST
// POST /api/posts/:id/unsave
// Removes post from saved list
// Access: Logged-in user
// ============================
router.post("/posts/:id/unsave", auth.authusermiddleware, postController.unsavePost);

// ============================
// DELETE POST
// DELETE /api/post/:id
// Deletes the post (only the owner can delete)
// Access: Logged-in user
// ============================
router.delete('/post/:id', auth.authusermiddleware, postController.deletePost);

module.exports = router;
