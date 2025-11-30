const mongoose=require('mongoose')
const userschema=new mongoose.Schema({
fullname:{
    type:String,
    required:true,
    trim:true
},
username:{
    type:String,
    required:true,
    trim:true,
    unique:true
},
email:{
    type:String,
    required:true,
    trim:true,
    unique:true
},
password:{
    type:String,
    required:true
},
bio: {
      type: String,
      default: "",
    },

    
    avatar: {
      type: String,   
      default: "",
    },

     posts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "post",
      }
    ],

    stories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "story",
      }
    ],

    savedPosts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "post",
      }
    ],
      followers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
      }
    ],

    following: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
      }
    ],

},
  {
    timestamps: true,
  })

const usermodel=mongoose.model("user",userschema)
module.exports=usermodel