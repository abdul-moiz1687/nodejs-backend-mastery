const {
    createUser: saveUser,
    findUser
} = require("../models/user");

//Singup

exports.createUser = async (email,password)=>{
    try{
if(!email || !password){
    throw new Error("Email And Password Are Required")
}

await saveUser(email.trim().toLowerCase(),password)
    }
    catch(error){
 throw error
    }
}

//Login
exports.login = async (email,password)=>{
try{
    if(!email || !password){
        throw new Error ("Email And Password Are Required")
    }
    const user = await findUser(email.trim().toLowerCase())

    if(!user || user.password !== password){
        return null
    }
 return{
    email:user.email,
   userId:user.userId
 };

 }catch(error){
 throw error
 }

}