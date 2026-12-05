const express = require('express')
const app  = express()

app.use(express.json())

//temporary user data 
const users= [
    {
        id:1,
        uname:"Abdul Moiz",
        email:"moiz123@gmail.com"
    },
    {
        id:2,
        uname:"Ali Moiz",
        email:"ali34@gmail.com"
    },
    {
        id:3,
        uname:"Ahmed",
        email:"amed213@gmail.com"
    }
]

app.get('/users',(req,res)=>{
res.status(200).json({
    success:true,
    data:users
})
})

//req.params
app.get('/users/:id',(req,res)=>{
    const userId = Number(req.params.id)

    const user = users.find((u)=>u.id === userId)

    if(!user){
return  res.status(404).json({
    message:"User Not Found",
    success:false
})
    }
    res.status(200).json({
    success:true,
    data:user
})
})


app.post('/users',(req,res)=>{
    const {uname,email} = req.body
    if(!uname || !email){
        return res.status(400).json({
            success:false,
            message:"Name And Email Are Requied"
        })
    }

    const newId = users.length > 0
    ? Math.max(...users.map((user)=> user.id)) + 1
    :1;

    const newUser={
    id : newId,
     uname:uname,
     email:email
    }

    users.push(newUser)

    res.status(201).json({
        success:true,
        message:"User Created Successfuly",
        data:newUser
    })
})

app.put('/users/:id',(req,res)=>{

    const userId = Number(req.params.id)

        const {uname , email} = req.body

    if(!uname || !email){
        return res.status(400).json({
            success:false,
            message:"Name And Email Are Required"
        })
    }
  
const userIndex = users.findIndex((u)=> u.id === userId)

if(userIndex === -1){
  return res.status(404).json({
        success:false,
        message:"User Not Found"
    })
}

users[userIndex]={
 id : userId,
  uname:uname,
  email:email
}

res.status(200).json({
    success:true,
     message:"user Updated Successfuly",
     data:users[userIndex]
})
})

app.patch('/users/:id',(req,res)=>{

    const userId = Number(req.params.id)

    const {uname,email} = req.body

    if(uname === undefined && email === undefined){
        return  res.status(400).json({
            success:false,
            message:"At Least One Field Updated"
        })
    }

    const userIndex = users.findIndex((u)=> u.id === userId)

    if(userIndex === -1){
        return res.status(404).json({
            success:false,
            message : "User Not Found"
        })
    }

    if(uname !== undefined){
      users [userIndex].uname= uname
    }
    if(email !==undefined){
        users [userIndex].email = email
    }

    res.status(200).json({
        success:true,
        message:"User Partially Created Successfully",
        data:users[userIndex]
    })
})

app.delete('/users/:id',(req,res)=>{

    const userId = Number(req.params.id);

    const {uname,email} = req.body

    const userIndex = users.findIndex((u)=> u.id === userId)

    if(userIndex === -1){
        return res.status(404).json({
            success:false,
            message:"User Not Found"
        })
    }
    const deleteUser = users[userIndex]

     users.splice(userIndex,1)

     res.status(200).json({
        success:true,
        message:"User Deleted Successfully",
        data:deleteUser
     })
})




app.listen(5000, () => {
    console.log('App listening on port 5000!');
});