const express = require('express');

const app = express();
 app.use(express.json());


app.post('/users',(req,res)=>{
    const userData = req.body;
   console.log(userData)
   res.json({
    message:"User Created Sucessfully",
    data:userData
   })
})   


app.get('/',(req,res)=>{
    res.send("All Products" )
})


// Get a specific user by ID
app.get('/users/:id', (req, res) => {

    const userId = req.params.id;

    res.send(`User ID is ${userId}`);

});
//query parameters
app.get("/products",(req,res)=>{
    const category = req.query.category;
    const sort = req.query.sort;

    res.send(`Products Category is ${category}, Sorted by ${sort}`)
})

app.listen(5000,()=>{
    console.log('Server is running on port 5000');
})