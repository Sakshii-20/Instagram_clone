const express=require('express')
const router=express.Router()
const authController=require('../controllers/auth.controller')
const { authusermiddleware } = require('../middlewares/authmiddleware');


router.post('/user/signup',authController.signup)
router.post('/user/signin',authController.signin)
router.get('/user/logout',authController.logout)
router.get("/home", authusermiddleware, (req, res) => {
  res.json({ message: "Home Page Authorized" });
});

module.exports=router