const {findUser,findById, create,updateById,patchById,deleteById} = require('../models/userModel')

const getAllUser = ()=>{
    return findUser()
}
const getUserById = (id)=>{
    return findById(id)
}

const addUser =(name)=>{
 if(typeof name !== "string" || name.trim() === ''){
    return null
 }
return  create(name.trim())
}

const updateUser = (id,name)=>{
    const cleanName = name.trim()

    return updateById(id,{
        name:cleanName
    })
}

const patchUser = (id, updatedFields) => {
    // 1. Check: kya request data object hai?
    if (
        !updatedFields ||
        typeof updatedFields !== "object" ||
        Array.isArray(updatedFields)
    ) {
        return { error: "Invalid update data" };
    }

    // 2. Sirf in fields ko update karne ki permission hai
    const allowedFields = ["name", "email"];
    const fields = Object.keys(updatedFields);

    // 3. Empty request reject karo
    if (fields.length === 0) {
        return { error: "At least one field is required" };
    }

    // 4. Check: koi unauthorized field toh nahi?
    const invalidFields = fields.filter(
        (field) => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        return { error: "Invalid fields provided" };
    }

    // 5. Validated data alag object mein rakho
    const cleanFields = {};

    if (updatedFields.name !== undefined) {
        if (
            typeof updatedFields.name !== "string" ||
            updatedFields.name.trim() === ""
        ) {
            return { error: "Name must be a valid string" };
        }

        cleanFields.name = updatedFields.name.trim();
    }

    if (updatedFields.email !== undefined) {
        if (
            typeof updatedFields.email !== "string" ||
            !updatedFields.email.trim().includes("@")
        ) {
            return { error: "Valid email is required" };
        }

        cleanFields.email = updatedFields.email.trim();
    }

    // 6. Ab Model ko update karne do
    return patchById(id, cleanFields);
};

const removeUser = (id)=>{
    return deleteById(id)
}


module.exports = {getAllUser,getUserById,addUser,updateUser,patchUser,removeUser};

// Jawab: Service Layer mein business logic rakhte hain. Isse Controller clean rehta hai aur business logic ko multiple jagah reuse kar sakte hain.