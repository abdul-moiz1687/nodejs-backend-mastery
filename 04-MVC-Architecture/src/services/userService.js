const {findUser,findById} = require('../models/userModel')

const getAllUser = ()=>{
    return findUser()
}
const getUserById = (id)=>{
    return findById(id)
}
module.exports = {getAllUser,getUserById};

// Jawab: Service Layer mein business logic rakhte hain. Isse Controller clean rehta hai aur business logic ko multiple jagah reuse kar sakte hain.