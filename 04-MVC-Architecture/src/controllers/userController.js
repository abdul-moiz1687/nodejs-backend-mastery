const {getAllUser,getUserById,addUser,updateUser,patchUser,removeUser} = require('../services/userService')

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

const createUser=(req,res)=>{
 const user = addUser(req.body.name)

 if(!user){
    return res.status(400).json({
        success:false,
        message:'Valid name is required'
    })

 }
     res.status(201).json({
        success:true,
        message:"User Created Successfully",
        data:user
     })
}

const updateUserController = (req,res)=>{
    const id = Number(req.params.id)

    const {name} = req.body

    if(!Number.isInteger(id)|| id <=0){
        return res.status(400).json({
            success:false,
            message:"Invalid User Id"
        })
    }

    if(typeof name !== "string" || name.trim()===""){
        return res.status(400).json({
            success:false,
            message:"Valid Name is Required"
        })
    }

    const updatedUser = updateUser(id,name);

    if(!updatedUser){
        return res.status(404).json({
  success:false,
  message:"User Not Found"
        })
    }

    return res.status(200).json({
        success:true,
        message:"User Updated Successfully",
        data:updateUser
    })
}

const patchUserController = (req,res)=>{
    const id = Number(req.params.id)

    //Check user Id
    if(!Number.isInteger(id) || id <= 0){
  return res.status(400).json({
    success:false,
    message:"Invalid User Id"
  })
    }
      // check request body
if(
    !req.body ||
    typeof req.body !== "object" ||
    Array.isArray(req.body)
){
    return res.status(400).json({
        success:false,
        message:"Request Body Must Be an Object"
    })
}
 //call service
const result = patchUser(id,req.body)

// Handle validation error
if(result?.error){
 return res.status(400).json({
    success:false,
    message:result.error
 })

 
}
if(!result){
    return res.status(404).json({
        success:false,
        message:"User Not Found"
    })
 }
 return res.status(200).json({
    success:true,
    message:"User Updated Successfully",
    data:result
 })
}

const deleteUserController = (req,res)=>{
    const id = Number(req.params.id)

if(!Number.isInteger(id) || id <= 0 ){
return res.status(400).json({
    success:false,
    message:"Invalid User Id"
 })
}

   const deletedUser = removeUser(id)

   if(!deletedUser){
    return res.status(404).json({
        success:false,
        message:"User Not Found"
    })
   }

   return res.status(200).json({
    success:true,
    message:"User Deleted Successfully",
    data:deletedUser
   })

}
module.exports = {getUsers,getUser,createUser,updateUserController,patchUserController,deleteUserController};