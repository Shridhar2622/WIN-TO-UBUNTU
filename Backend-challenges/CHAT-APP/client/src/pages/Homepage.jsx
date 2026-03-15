import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { useGlobalContext } from '../store/GlobalContext';
import { useSocketStore } from '../store/SocketContext';

function Homepage() {
  const userName=useGlobalContext((state)=>state.userName)
  const socket=useSocketStore((state)=>state.socket)
  const setUserName=useGlobalContext((state)=>state.setUserName)
  const setRoomId=useGlobalContext((state)=>state.setRoomId)
  const roomId=useGlobalContext((state)=>state.roomId)
  const [thisRoom,setThisRooom]=useState("");
  const navigate = useNavigate();
  useEffect(()=>{
    if(!socket) return
    socket.on("takeRoomId",(data)=>{
      setRoomId(data)
      navigate(`/chat/${data}`);
    })
    socket.on("handShake",(data)=>{
      setRoomId(data);
      navigate(`/chat/${data}`)
    })
    socket.on("Roomerror",(data)=>{
      toast.warning(data);
    })
      return()=>{
        socket.off("takeRoomId")
        socket.off("Roomerror")
        socket.off("handShake")
      }
  },[socket])




  const handleJoin = (isCreating) => {
    if (!userName.trim()) {
      toast.warning("Please enter a username to proceed")
      return;
    }
    
    // If not creating, must have a room ID
    if (!isCreating && !thisRoom.trim()) {
      toast.warning("Please enter the room ID")
      return;
    }

    // Generate a random room ID if creating
    if(isCreating){
      const info={userName}
      socket.emit("getRoomId",info)
    }else
    {
      socket.emit("checkRoom",{userName,roomId:thisRoom})
    }
    
  }
  return (
    
    <div className="relative w-full min-h-screen flex items-center justify-center text-white px-4 overflow-hidden selection:bg-indigo-500/30">
      <ToastContainer autoClose={2000} theme="dark" />
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-fuchsia-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl p-8 sm:p-10 flex flex-col gap-8">

        <div className="text-center space-y-2">
          <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent pb-1">
            Just Chat
          </h1>
          <p className="text-gray-400 font-light text-lg">
            Connect instantly, beautifully.
          </p>
        </div>

        <div className="flex flex-col gap-4 mt-2">
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-300 ml-1">What should we call you?</label>
            <input
              onKeyDown={(e)=>{
                if(e.key=="Enter")
                {
                  handleJoin(true)
                }
              }} 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your name"
              className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500
              focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all duration-300"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Room ID (optional if creating)</label>
            <input
              onKeyDown={(e)=>{
                if(e.key=="Enter")
                {
                  handleJoin(false)
                }
              }}
              value={thisRoom}
              onChange={(e) => setThisRooom(e.target.value)}
              placeholder="Enter Room ID"
              className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500
              focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all duration-300 uppercase"
            />
          </div>

        </div>

        <div className="flex flex-col gap-4 mt-2">
          <button 
            onClick={() => handleJoin(false)}
            className="w-full bg-indigo-600 hover:bg-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] transition-all duration-300 rounded-xl py-4 font-semibold tracking-wide text-lg"
          >
            Join Room
          </button>
          
          <button 
            onClick={() => handleJoin(true)}
            className="w-full bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-all duration-300 rounded-xl py-3.5 font-medium tracking-wide flex items-center justify-center gap-2"
          >
            Create New Room
          </button>
        </div>

      </div>

    </div>
  )
}

export default Homepage