const mongoose = require("mongoose");

const storyschema = new mongoose.Schema(
  {
    image: {
      type: String,
      required: true,
    },
    caption: { 
      type: String
     },


    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    expiresAt: {
      type: Date,
      default: () => Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    }
  },
  {
    timestamps: true,
  }
);

const storymodel = mongoose.model("story", storyschema);
module.exports = storymodel;
