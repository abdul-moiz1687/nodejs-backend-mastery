const users = [
    {
        id: 1,
        name: "Ali",
        email: "ali@gmail.com"
    },
    {
        id: 2,
        name: "Ahmed",
        email: "ahmed@gmail.com"
    }
];

const findUser = ()=>{
    return users;
}
const findById = (id)=>{
    return users.find((user)=>user.id === id)
}

const updateById = (id,updateData)=>{
    const user = users.find((user)=> user.id === id)

    if(!user){
        return null ;
    }

    user.name = updateData.name;

    return users;
}

const create = (name)=>{
  const newId = users.length > 0
  ? Math.max(...users.map((user)=> user.id)) + 1
  :1;

  const newUser={
    id : newId,
  name:name
  }
   users.push(newUser)

   return newUser
}

const patchById = (id,updatedField)=>{
 const user = users.find((user)=> user.id === id )

 if(!user){
 return null
 }

 if(updatedField.name !== undefined){
     user.name = updatedField.name

 }

    if(updatedField.email !== undefined){
        user.email = updatedField.email
    }
    return user
}

const deleteById = (id)=>{
    const index = users.findIndex((user)=> user.id === id)


  if(index=== -1){
    return null
  }

  const deletedUser  = users.splice(index,1)[0]

  return deletedUser
}

module.exports = {findUser,findById,create,updateById,patchById,deleteById}