require('dotenv').config();
const express=require('express')
const app=express()
const cors=require('cors')
const cookieparser=require('cookie-parser')
const authRoutes=require('./routes/auth.routes')
const postRoutes=require('./routes/post.routes')
const userRoutes=require('./routes/user.route')
const storyRoutes=require('./routes/story.route')

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(cookieparser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth',authRoutes)
app.use('/api',postRoutes)
app.use('/api',userRoutes)
app.use('/api/stories',storyRoutes)




app.get('/',(req,res)=>{
res.send("hello world")
})

module.exports=app