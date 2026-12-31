const express = require('express')
const http = require('http')
const {Server} = require('socket.io')
const path = require('path')

const app = express()

//HTtp server create krna 
const server = http.createServer(app)

// Socket.IO ko HTTP server se connect karna
const io = new Server(server)

//frontend file serve krna 
app.use(express.static(path.join(__dirname,'public')))

//test routes
app.get('/health',(req,res)=>{
    res.json({
        success:true,
        message:"socket server is running"
    })
})

//client connection 
io.on('connection',(socket)=>{
    console.log("user connected:",socket.id)

    socket.on('join:room',(roomName)=>{
        const room = roomName.trim()
        if(!room){
            return
        }

if(socket.data.room){
socket.leave(socket.data.room)
}

socket.join(room)
socket.data.room = room

socket.emit('room:joined',room)
socket.to(room).emit(
    "user:joined",
  "A new user joined this room"
)


console.log(`${socket.id} joined ${room}`)
    })

    // client sa message recieve krna
   socket.on("support:message", (message, acknowledge) => {

    const reply = (success, responseMessage) => {
        if (typeof acknowledge === "function") {
            acknowledge({
                success,
                message: responseMessage
            });
        }
    };

    if (typeof message !== "string") {
        return reply(false, "Invalid message");
    }

    const cleanMessage = message.trim();

    if (!cleanMessage || cleanMessage.length > 500) {
        return reply(false, "Message must be 1-500 characters");
    }

    if (!socket.data.room) {
        return reply(false, "Join a room first");
    }

    io.to(socket.data.room).emit("support:message", {
        message: cleanMessage,
        sentAt: new Date().toISOString()
    });

    reply(true, "Message sent successfully");
});
//clean disconnected
socket.on('disconnect',(reason)=>{
  console.log("User Disconnected",socket.id)
  console.log('reason:',reason)
})

})

//server start
const PORT = 4000;

server.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`)
})