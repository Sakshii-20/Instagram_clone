const express = require('express');
const router = express.Router();
const storyController = require('../controllers/story.controller');
const auth = require('../middlewares/authmiddleware');
const upload = require('../middlewares/multer');



// POST /api/stories
// Upload a story (image or video)

// Access: Logged-in user
// ============================
router.post(
  '/',
  auth.authusermiddleware,
  upload.single('file'), // expects 'file' field
  storyController.createStory
);

// ============================
// GET ALL STORIES FEED
// GET /api/stories
// Returns all stories from all users
// Access: Logged-in user
// ============================
router.get('/', auth.authusermiddleware, storyController.getStories);

// ============================
// GET SINGLE USER STORIES
// GET /api/stories/:userId
// Returns all stories posted by a specific user
// Access: Logged-in user
// ============================
router.get('/user/:userId', auth.authusermiddleware, storyController.getUserStories);

// ============================
// DELETE OWN STORY
// DELETE /api/stories/:id
// Deletes a story by ID
// Only the owner of the story can delete it
// Access: Logged-in user
// ============================
router.delete('/:id', auth.authusermiddleware, storyController.deleteStory);

module.exports = router;
