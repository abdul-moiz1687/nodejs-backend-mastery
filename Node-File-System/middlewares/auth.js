const jwt = require('jsonwebtoken')
const {SECRET_KEY} = require('../data/key')

exports.verify =(req,res,next)=>{
const token = req.headers.token

  if(!token){
    return res.status(401).json({
        success:false,
        messsage:"Authentication token required"
    })
  }

jwt.verify(token,SECRET_KEY,(err,decode)=>{
    if(err){
        return res.status(401).json({
            success:false,
            messsage:"Authentication Failed"
        })
    }

    req.user = decode

    next()
})

}