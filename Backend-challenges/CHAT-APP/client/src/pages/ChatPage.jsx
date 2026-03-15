import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Users from "../components/Users";
import Chats from "../components/Chats";
import { useGlobalContext } from "../store/GlobalContext";
import { useEffect } from "react";
import { useSocketStore } from "../store/SocketContext";
import { ToastContainer, toast } from 'react-toastify';
import { useRef } from "react";

function ChatPage() {
  const navigate = useNavigate();
  const [selectedUser, setSelectedUser] = useState({
    user: "Everyone",
    userId: "Everyone"
  });
  const [users, setUsers] = useState([]);
  const roomId = useGlobalContext((state) => state.roomId)
  const socket = useSocketStore((state) => state.socket)
  const socketId = useSocketStore((state) => state.socketId)
  const userName = useGlobalContext((state) => state.userName)
  const [message,setMessage]=useState("");
  const [isCopied,setIsCopied]=useState(false)
  const [messages,setMessages]=useState([]);
  const newMessageScroll=useRef(null);


  useEffect(()=>{
    if(!userName || !roomId || !socket)
    {
      navigate("/")

    }
  },[userName,roomId,navigate,socket])



  useEffect(()=>{
    if(newMessageScroll.current)
    {
    newMessageScroll.current.scrollIntoView({
      behavior: "smooth"
    })
  }
  },[messages])
  useEffect(() => {

    socket.on("roomUpdate", (data) => {
      console.log(data.users);
      const everyoneUser = { socketId: "Everyone", userName: "Everyone" }
      const currentUser = data.users.find(
        user => user.socketId === socket.id
      )
      const otherUsers = data.users.filter(
        user => user.socketId !== socket.id
      )
      setUsers([
        everyoneUser,
        currentUser,
        ...otherUsers
      ])
      toast.info(`Welcome to the room ${userName}`)
    })

    socket.on("user_left", (data) => {
      const everyoneUser = { socketId: "Everyone", userName: "Everyone" }
      setUsers([everyoneUser, ...data.users])
      toast.info(`user ${data.userName} left the room`)
    })

    socket.on("message",(data)=>{  
      setMessages(data.filter((item)=> item.reciever=="Everyone" || item.reciever==socket.id || item.sender==socket.id));
    })


    socket.emit("userJoin", { userName, roomId ,socketId})
    return () => {
      socket.emit("userLeave")
      socket.off("roomUpdate")
      socket.off("user_left") 
      socket.off("message") 
    }
  }, [])


  function handleMessage(){

    if(!message)
    {
        toast.warning("Please enter the message")
        return 
    }
    const time = new Date(Date.now()).toLocaleTimeString();
    socket.emit("send_message",{userName,message,time,sender:socket.id,reciever:selectedUser.userId})
    setMessage("")
  }
  

 

  return (
    <div className="relative w-full h-screen flex text-white overflow-hidden bg-[#030014] selection:bg-indigo-500/30">
      <ToastContainer autoClose={2000} theme="dark" />
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 flex w-full h-full max-w-7xl mx-auto p-4 md:p-6 gap-6">

        {/* USERS SIDEBAR */}
        <Users users={users} selectedUser={selectedUser} setSelectedUser={setSelectedUser} />

        {/* CHAT AREA */}
        <div className="flex flex-col flex-1 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">

          {/* HEADER */}
          <div className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-black/10">
            <div>
              <span className="text-gray-400 mr-2 text-lg">Talking with:</span>
              <span className="font-semibold text-white tracking-wide text-lg">{selectedUser.user}</span>
            </div>

            {/* ROOM ID DISPLAY */}
            <div className={` ${isCopied ? "opacity-50":""} flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-xl`}>
              <span className="text-sm text-gray-400">Room ID:</span>
              <span className="font-mono font-bold text-indigo-400 tracking-wider">
                {roomId}
              </span>
              <button
                title={`${isCopied?"copied":"click to copy"}`}
                disabled={isCopied}
                onClick={async() =>{ 
                  await navigator.clipboard.writeText(roomId)
                  setIsCopied(true);
                }}
                className={` ml-2 hover:text-white text-gray-400 transition`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
                </svg>
              </button>
            </div>
          </div>

          {/* MESSAGES */}
          <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6 scroll-smooth">
            {messages.map((msg,index) => (
              <Chats  key={index} msg={msg} />
            ))}
            <div ref={newMessageScroll} ></div>
          </div>

          {/* INPUT */}
          <div className="p-5 bg-black/10 border-t border-white/10">
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-indigo-500/50 focus-within:border-transparent transition-all duration-300 shadow-inner">
              <input
                onKeyDown={(e)=> {if(e.key=="Enter"){handleMessage()}}}
                value={message}
                onChange={(e)=>setMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-transparent px-4 py-2 outline-none text-white placeholder-gray-500 text-[15px]"
              />
              <button  onClick={handleMessage} className="bg-gradient-to-r from-indigo-500 to-indigo-600 p-3 rounded-xl hover:from-indigo-400 hover:to-indigo-500 transition-all duration-300 shadow-[0_0_15px_rgba(79,70,229,0.3)] hover:shadow-[0_0_20px_rgba(79,70,229,0.5)]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 ml-0.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                </svg>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ChatPage;