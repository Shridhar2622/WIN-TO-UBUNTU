import { Server } from "socket.io";
import http from "http";
import express from "express";
import { generateRoom } from "../utils/roomGenerator.js"

const rooms = {}


const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

io.on("connection", (socket) => {
    //socket emit

    socket.on("getRoomId", (data) => {
        const roomId = generateRoom()
        rooms[roomId]={
            users: [],
            messages: []
        }
        console.log("room created",rooms)
        socket.emit("takeRoomId", roomId);
    })


    socket.on("checkRoom",(data)=>{
        console.log(data)
        if(!rooms[data.roomId])
        {
            const info="Room doesn't exist"
            socket.emit("Roomerror",info)
            return 
        }

        socket.emit("handShake",data.roomId)

    })

    socket.on("userJoin",(data)=>{
        socket.roomId=data.roomId
        socket.userName=data.userName
        socket.join(data.roomId)
        const user={userName:data.userName,socketId:socket.id}
        rooms[data.roomId].users.push(user)
        
        io.to(data.roomId).emit("roomUpdate",rooms[data.roomId]);
        if(rooms[socket.roomId].messages.length > 0)
        {
            socket.emit("message",rooms[socket.roomId].messages)
        }
    })


    socket.on("send_message",({userName,message,time,sender,reciever})=>{
        const info={userName,message,time,sender,reciever}
        rooms[socket.roomId].messages.push(info)
        if(reciever==="Everyone")
        {
            io.to(socket.roomId).emit("message",rooms[socket.roomId].messages)
        }else
        {
           io.to(reciever).to(sender).emit("message",rooms[socket.roomId].messages)
        }
    })


    socket.on("userLeave",()=>{
        if(!socket.roomId || !rooms[socket.roomId])
        {
            return
        }
       const Updateduser=rooms[socket.roomId].users.filter((data)=> data.socketId!=socket.id)
        rooms[socket.roomId].users=Updateduser
        io.to(socket.roomId).emit("user_left",{users : rooms[socket.roomId].users,userName:socket.userName});
        console.log("after anyone joins",rooms)
        socket.leave(socket.roomId)
        socket.roomId=null
    })

    socket.on("disconnect",()=>{
        if(!socket.roomId || !rooms[socket.roomId])
        {
            return 
        }
        const Updateduser=rooms[socket.roomId].users.filter((data)=> data.socketId!=socket.id)
        rooms[socket.roomId].users=Updateduser   
        io.to(socket.roomId).emit("user_left",{users : rooms[socket.roomId].users,userName:socket.userName});
            if(rooms[socket.roomId].users.length<1)
            {
                delete rooms[socket.roomId]
            }
    })

    
    
});

export { app, io, server };
