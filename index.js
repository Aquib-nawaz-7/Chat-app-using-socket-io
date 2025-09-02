const express = require('express')
const http = require('http')
const socketIo = require('socket.io')
const path = require('path')

const app = express()
const server = http.createServer(app)
const io = socketIo(server)

const users = {}

// Serve static files
app.use(express.static(path.join(__dirname)))

// Serve the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'))
})

io.on('connection', socket => {
    console.log('A user connected:', socket.id)
    
    socket.on('new-user-joined', name => {
        console.log('New user joined:', name)
        users[socket.id] = name
        socket.broadcast.emit('user-joined', name)
    })
    
    socket.on('send', message => {
        socket.broadcast.emit('receive', {message: message, name: users[socket.id]})
    })
    
    socket.on('disconnect', () => {
        console.log('User disconnected:', users[socket.id])
        if (users[socket.id]) {
            socket.broadcast.emit('user-left', users[socket.id])
            delete users[socket.id]
        }
    })
})

server.listen(8000, () => {
    console.log('Server started successfully on port 8000')
})
