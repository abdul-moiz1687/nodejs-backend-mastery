const express = require("express")
const bodyParser = require('body-parser')
const path = require('path')

const formRoutes = require('./routes/form')
const todoRoutes = require('./routes/todo')
const authRoutes = require("./routes/auth");
const {verify} = require('./middlewares/auth')

const app = express()

//custom middleware
app.use((req,res,next)=>{
    console.log(req.method , req.url)
    next()
})

// Form data parse karna
app.use(bodyParser.urlencoded({extended:true}))

// JSON data parse karna
app.use(bodyParser.json())

// Public files serve karna
app.use(express.static(path.join(process.cwd(),'public')))

app.set('view engine','ejs');
app.set('views','views')

// Form routes connect karna
app.use('/form',formRoutes)
app.use('/todo',verify,todoRoutes)
app.use('/auth',authRoutes)

app.listen(3000, () => {
    console.log('App listening on port 3000!');
})