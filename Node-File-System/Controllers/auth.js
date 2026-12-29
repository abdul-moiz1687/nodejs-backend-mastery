const {
    createUser: saveUser,
    findUser
} = require("../models/user");

const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const {SECRET_KEY} = require('../data/key');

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

    if(!user){
        return null
    }

const passwordMatched = await bcrypt.compare(
    password,
    user.password
)

if(!passwordMatched){
    return null
}

const token = jwt.sign(
    {
        email:user.email,
        userId:user.userId
    },
    SECRET_KEY,{
expiresIn:'1h'
    }
);
return {token}

 }catch(error){
 throw error
 }

}