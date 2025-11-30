const Story = require('../models/story.model');
const cloudinary = require('../config/cloudinary');
const mongoose = require('mongoose'); // agar CommonJS style


const createStory = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "File is required" });
    }

    const resourceType = req.file.mimetype.startsWith('video/') ? 'video' : 'image';

    const result = await cloudinary.uploader.upload(req.file.path, {
      resource_type: resourceType,
    });

    const newStory = await Story.create({
      image: result.secure_url,
      caption: req.body.caption, 
      postedBy: req.user._id,
    });

    res.status(201).json({ message: "Story created successfully", story: newStory });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong", error });
  }
};

// GET ALL STORIES

const getStories = async (req, res) => {
  try {
    const stories = await Story.find()
      .populate('postedBy', 'username avatar')
      .sort({ createdAt: -1 });

    if (stories.length === 0) {
      return res.status(404).json({ message: "Story has not uploaded" });
    }

    res.status(200).json(stories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong", error });
  }
};


// GET STORIES OF SINGLE USER
const getUserStories = async (req, res) => {
  try {
    const userId = req.params.userId.trim();

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    const stories = await Story.find({ postedBy: userId })
      .populate('postedBy', 'username avatar')
      .sort({ createdAt: -1 });

    res.status(200).json(stories);
     } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong", error });
  }
};


const deleteStory = async (req, res) => {
  try {
    const storyId = req.params.id.trim();
    const userId = req.user._id.toString();

    const story = await Story.findById(storyId);
    if (!story) {
      return res.status(404).json({ message: "Story not found" });
    }

    if (story.postedBy.toString() !== userId) {
      return res.status(403).json({ message: "You can delete only your own story" });
    }

    await story.deleteOne();
    res.status(200).json({ message: "Story deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong", error });
  }
};

module.exports = {
  createStory,
  getStories,
  getUserStories,
  deleteStory
};
