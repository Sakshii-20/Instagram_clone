const mongoose=require('mongoose')
const postschema=new mongoose.Schema({
caption: {
      type: String,
      default: "",
    },

    image: {
      type: String,   
      required: true,
    },

    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
     likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
      }
    ],

    comments: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "user",
        },
        text: String,
        createdAt: {
          type: Date,
          default: Date.now,
        }
      }
    ]
},{
    timestamps: true,
  })

  const postmodel=mongoose.model("post",postschema)
  module.exports=postmodel