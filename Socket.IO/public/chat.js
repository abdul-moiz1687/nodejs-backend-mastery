let currentRoom = null;
const socket = io()

const form = document.getElementById('chat-form')
const input = document.getElementById('message')
const messages = document.getElementById('messages')
const status = document.getElementById('status')
const roomForm = document.getElementById('room-form')
const roomInput = document.getElementById('room-name')

//connection status

socket.on('connect',()=>{
    status.textContent = "Connected";
    if(currentRoom){
        socket.emit('join:room',currentRoom)
    }
})

socket.on('disconnect',(reason)=>{
    status.textContent = `Disconnect ${reason}`
})

socket.on('room:joined',(room)=>{
    status.textContent = `join room ${room}`
})

socket.on('user:joined',(message)=>{
    const li = document.createElement('li')

    li.textContent =message
    messages.appendChild(li)
})

//server sa message receive krna 
socket.on('support:message',(data)=>{
    const li = document.createElement('li')

li.textContent = data.message

messages.appendChild(li)

})

roomForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const roomName = roomInput.value.trim();
    if (!roomName) return;

currentRoom = roomName

    socket.emit('join:room', roomName);
});

//form submit hona pr message bhjna 
form.addEventListener("submit",(event)=>{
    event.preventDefault()

    const message = input.value.trim()

    if(!message){
        return 
    }

 socket.emit("support:message", message, (response) => {

        if (response.success) {
            status.textContent = response.message;
        } else {
            status.textContent = response.message;
        }

    });
input.value = ""

})