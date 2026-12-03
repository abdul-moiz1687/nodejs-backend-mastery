const express = require('express');

const app = express();

// Middleware function to log request details
// app.use((req,res,next)=>{
//     console.log(`${req.method} ${req.url}`);
//     next();
// })

// // Route handler for the root path
// app.get('/',(req,res)=>{
//     res.send('Hello, World!');
// })

// Built-in Middleware
// app.use(express.json());

// app.post('/users',(req,res)=>{
//     const userData = req.body;
//     console.log(userData);
//     res.json(
//         {
//             message:"User data received successfully",
//             data:userData
//         }
//     )
// })

//custom Middleware
const loggerMiddleware = (req,res,next)=>{
    console.log(`Method: ${req.method}, URL: ${req.url}`);
    next();
}

//resgister middleware
app.use(loggerMiddleware);

app.get('/',(req,res)=>{
res.send('Home Page')
})

app.post('/users',(req,res)=>{
    res.json({
        message:"User Data Recieved",
        data:req.body
    })
})

//error handling routes
app.get('/error',(req,res,next)=>{
    const error = new Error('Something went Wrong')
    next(error)
})


// error handling wala middleware 
app.use((err,req,res,next)=>{
    console.log(err.message)

    res.status(500).json({
     success:false,
     message:err.message
    })
})
// Error Handling Middleware kya hota hai?
// Ye Express ka special middleware hota hai jo application ke errors ko handle karta hai aur client ko proper error response bhejta hai.
// Q: next(error) ka kya kaam hai?
// Ye Express ko batata hai ke request mein error aaya hai. Express phir Error Handling Middleware ko execute karta hai.

app.listen(5000,()=>{
    console.log("Server is running on port 5000");
})


// Custom Middleware kya hota hai?
// Custom Middleware woh function hota hai jo developer khud banata hai. Iska use request ko check ya process karne ke liye hota hai.

// Middleware kya hota hai?

// Middleware ek function hota hai jo request aur response ke darmiyan execute hota hai. Ye request ko check ya process kar sakta hai.
//  next() ka kya kaam hai?

// next() Express ko agle middleware ya route handler tak continue karne deta hai.