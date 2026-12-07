const users=[
    {id:1,name:"Moiz"},
    {id:2,name:"Ali"}
]

const findUser = ()=>{
    return users;
}
const findById = (id)=>{
    return users.find((user)=>user.id === id)
}

module.exports = {findUser,findById}