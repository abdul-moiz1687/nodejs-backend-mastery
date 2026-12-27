const express = require('express')

const {
    createUser,
    login 
}= require('../Controllers/auth')

const router = express.Router();

//Signup Routes

router.post('/signup',async(req,res)=>{
    try{
        await createUser(req.body.email , req.body.password)
return res.status(201).json({
    success:true,
    message:"User Created Sucessfully"
})

    }catch(error){
        const status = error.message === "User Already Exist"
        ?409
        :error.message === "Email And Password Are Required"
        ? 400
        :500

        return res.status(status).json({
            success:false,
            message:error.message
        })
    }
})

//Login Routes

router.post('/login',async(req,res)=>{
  try{
const user = await login(req.body.email , req.body.password)
if(!user){
    return res.status(401).json({
        success:false,
        message:"Invalid Email And Password"
    })
}
return res.status(200).json({
success:true,
message:"Login Successful",
data:user
})
  }
  catch(error){
return res.status(500).json({
    success:false,
    message:"Internal Server Error"
})
}
})

module.exports = router