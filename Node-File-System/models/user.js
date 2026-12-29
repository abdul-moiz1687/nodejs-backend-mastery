const fs = require('fs')
const path = require('path')
const bcrypt = require('bcrypt')


const jsonFilePath = path.join(process.cwd(),'data','users.json')

const readData = ()=>{
    return new Promise ((resolve,rejects)=>{
        fs.readFile(jsonFilePath,'utf8',(err,data)=>{
            if(err){
                return rejects(err)
            }
            try{
                const users = JSON.parse(data)
                resolve(users)
            }
            catch(error){
rejects(error)
            }
        })
    })
}

const writeData = (users)=>{
    return new Promise((resolve,rejects)=>{
        fs.writeFile(
            jsonFilePath,
            JSON.stringify(users,null,2),
            'utf8',
            (err)=>{
                if(err){
                    return rejects(err)
                }
                resolve()
            }
        )
    })
}

exports.createUser = async (email,password)=>{
try{
const users = await readData()

const matched = users.find(
    (users)=>users.email === email 
);
if(matched){
    throw new Error ("User Already Exist")
}
const userId = Date.now()

const hashedPassword = await bcrypt.hash(password,12)

 await writeData([
    ...users,
    {
        email,
        password : hashedPassword,
        userId
    }
 ])

}
catch(error){
 throw error
}
}

exports.findUser = async (email)=>{
    const users = await readData()

const matched  = users.find(
    (user)=> user.email === email
)
return matched

}