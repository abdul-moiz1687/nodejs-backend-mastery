const http = require('http')
const fs = require('fs')
const path = require('path')

// File ka complete path
const filePath = path.join(process.cwd(),'data.txt')

//server create krna 
const server = http.createServer((req,res)=>{

    //Home Routes
    if(req.url === '/'){
  res.end('server is working')
    }

// form show krna 
else if(req.url === "/form" && req.method === 'GET'){
    res.setHeader('Content-Type','text/html')

    res.end(
        `
        <form action = "/submit" method = "POST">
         <input name="name" placeholder="Enter your name" />
                <input name="email" placeholder="Enter your email" />
                <button type="submit">Submit</button>
        </form>
        `
    )
}

//form ka data receive krna 

else if(req.url === "/submit" && req.method === 'POST'){
 let data = ''
 req.on('data',(chunk)=>{
    data += chunk
 })

req.on("end",()=>{
  // Existing file se data read karna

fs.readFile(filePath,"utf-8",(err,fileData)=>{
    if(err){ 
   res.statusCode =500;
   return res.end("unable to read file")
   }

  // Purane data ke saath naya data add karna

  const newData = fileData
  ? fileData + '/n' + data
 :data

// Updated data file mein save karna
fs.writeFile(filePath,newData,(err)=>{
  if(err){
    res.statusCode(500);
   return res.end('Unable to save data')
  }
  res.end("Data Saved Sucessfully")
})})
})}

else{
    res.statusCode = 404;
    res.end("Page Not Found")
}
})

server.listen(3000,()=>{
    console.log("Server running at http://localhost:3000")
})