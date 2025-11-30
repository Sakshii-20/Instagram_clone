const usermodel=require('../models/user.model')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')


async function signup(req,res){
   
    try{
        const {email,password,username,fullname}=req.body;

       const isUserAlreadyExists = await usermodel.findOne({
    $or: [{ email }, { username }]});

        if(isUserAlreadyExists){
            return res.status(401).json({
                message:"user already exist please login"
            })
        }
    const hashedPassword=await bcrypt.hash(password,10)

    const user=await usermodel.create({
        fullname,username,email,password:hashedPassword
    })

    const token=jwt.sign({id:user._id},"c46a779b725282a2110b9b9570e0d860")

    res.cookie("token",token)
    res.status(201).json({
        message:"user created successfully",
        user:{
            _id:user._id,
            email:user.email,
            fullname:user.fullname,
            username:user.username


        }
    })

    }
    catch(err){
        console.error("error in creating user account",err);
        res.status(501).json({
            message:"internal server error"
        })
    }

}

async function signin(req, res) {
  
  const { identifier, password } = req.body;

  if (!identifier) {
    return res.status(400).json({ message: "Username or email is required" });
  }


  const user = await usermodel.findOne({
    $or: [{ email: identifier }, { username: identifier }]
  });

  if (!user) {
    return res.status(401).json({ message: "Invalid username/email or password" });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid username/email or password" });
  }

  const token = jwt.sign({ id: user._id }, "c46a779b725282a2110b9b9570e0d860");

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production'
  });

  res.status(200).json({
    message: "User successfully logged in",
    user: {
      _id: user._id,
      email: user.email,
      fullname: user.fullname,
      username: user.username
    }
  });

}

 function logout(req,res){
res.clearCookie("token")
res.status(201).json({
    message:"user logged out successfully"
})

 }

module.exports={signup,signin,logout}