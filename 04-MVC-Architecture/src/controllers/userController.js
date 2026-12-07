const {getAllUser,getUserById} = require('../services/userService')

const getUsers = (req,res)=>{
    const users = getAllUser();
   
    res.status(200).json({
        success:true,
        data:users
    })
}

const getUser = (req,res)=>{

    const id = Number(req.params.id)

    const user = getUserById(id)

    if(!user){
      return  res.status(404).json({
       success:false,
       message:"User Not Found"
        })
    }

    res.status(200).json({
        success:true,
        data:user
    })
}


module.exports = {getUsers,getUser};