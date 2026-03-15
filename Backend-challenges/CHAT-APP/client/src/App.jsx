// import React, { useState, useEffect, useRef } from "react"; // 🔴 CHANGE 1: added useRef
// import { io } from "socket.io-client";
// import { ToastContainer, toast } from 'react-toastify';
// const socket = io("http://localhost:3000");

// function Users({onClick, userName, socketId }) {

//   return (
//     <div onClick={onClick} className={`w-full h-15 hover:bg-slate-200 hover:text-black transition ease-in bg-slate-700 flex items-center justify-center text-xl`}>
//       {socketId == socket.id ? <div>{userName} (you)</div> : <div>{userName} </div>}
//     </div>
//   );
// }

// function Chat({time, id, sender, text }) {
//   const isMe = id === socket.id;
 
//   return (
//     <div className={`mt-3 px-4 flex flex-col gap-1 ${isMe ? "items-end" : "items-start"}`}>
//       {/* 🔴 CHANGE 5: removed ref={scrollDown} from here */}
//       <div className="text-sm text-gray-100">{sender}</div>

//       <div className={`relative w-fit max-w-[70%] p-3 pr-14 ${isMe ? "bg-green-900" : "bg-slate-800"} text-white rounded-tl-2xl rounded-br-2xl break-all text-lg`}>
//         {text}
//         <span className="absolute bottom-1 right-2 text-[10px] text-gray-200 opacity-60">
//           {time}
//         </span>
//       </div>
//     </div>
//   );
// }

// function App() {

//   const [userName, setUserName] = useState("")
//   const [messages, setMessages] = useState([]);
//   const [message, setMessage] = useState("");
//   const [users, setUsers] = useState([]);
//   const [reciever, setReciever] = useState("");
//   const [selectUser,setSelectUser]=useState("everyone")

//   const bottomRef = useRef(null); // 🔴 CHANGE 2: created ref for bottom of chat

//   useEffect(() => {
//     socket.on("connect", () => {
//       setUserName(socket.id);
//     });

//     socket.on("user_joined", (data) => {
//       setUsers(data.users);
//       if (socket.id == data.socketId) {
//         toast.success(`${data.userName} you have joined `);
//       }
//       else {
//         toast.info(`New user ${data.userName} joined `);
//       }
//     })

//     socket.on("user_left", (data) => {
//       setUsers(data.users);
//       toast.warning(`user left ${data.userName}`);
//     })

//     socket.on("sent_message", (data) => {
//       setMessages(data);
//     })

//     return () => {
//       socket.off("connect");
//       socket.off("user_joined");
//       socket.off("user_left");
//       socket.off("sent_message");
//     }

//   }, [])

//   // 🔴 CHANGE 3: scroll to latest message when messages update
//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   //messages sent
//   function handleMessages() {
//     if (!userName) {
//       toast.warning("Please enter the username")
//       return
//     }
//     else if (!message) {
//       return
//     }
//     else {
//       socket.emit("message", { message, reciever, userName })
//       setMessage("");
//       setSelectUser("everyone")
//       setReciever("")
//     }
//   }

//   //handle newUsers
//   function handleJoin() {

//     if (!userName) {
//       toast.warning("Please enter the username")
//       return
//     }

//     const info = { userName, socketId: socket.id }
//     socket.emit("client_joined", { info, userName })
//     toast.info(`welcome ${userName} to this chat`)
//   }

//   //handle click to select user
//   function handleSelectUser(id)
//   {
//     const Name= users.filter((data)=> data.socketId==id)
//     setSelectUser(Name[0].userName);
//     setReciever(id)
//   }

//   return (
//     <div className="flex items-center justify-center h-screen gap-5 flex-col bg-neutral-900 text-white">

//       <ToastContainer autoClose={2000} theme="dark" />

//       <div className="flex items-center gap-8">
//         <label className="text-2xl">Username:</label>
//         <input value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="Enter your username" className="w-[600px] pl-2 h-10 border-white border"></input>
//         <button onClick={handleJoin} className="bg-blue-500 hover:bg-blue-600 transition ease-in cursor-pointer text-white w-20 h-10 rounded-md">submit</button>
//       </div>

//       <div className="flex gap-12">

//         {/* USERS PANEL */}
//         <div className="w-80 h-[600px] border-white border-2 flex flex-col overflow-auto">
//           <h1 className="h-10 text-center text-2xl border-b text-white">Users</h1>

//           <div className="flex flex-col gap-2">
//             {users && users.map((data) => {
//               return <Users onClick={()=>handleSelectUser(data.socketId)} key={data.socketId} socketId={data.socketId} userName={data.userName} />
//             })}
//           </div>

//         </div>

//         {/* CHAT PANEL */}
//         <div className="w-[600px] h-[600px] border-2 flex flex-col overflow-auto">

//           <h1 className="text-center h-10 text-3xl border-b">Messages</h1>

//           {messages && messages.map((data, index) => {

//             if (data.reciever === "everyone") {
//               return <Chat time={data.time} key={index} id={data.id} sender={data.userName} text={data.message} />;
//             }

//             if (data.reciever === socket.id || data.id == socket.id) {
//               return <Chat time={data.time} key={index} id={data.id} sender={data.userName} text={data.message} />;
//             }

//             return null;

//           })}

//           <div ref={bottomRef}></div> {/* 🔴 CHANGE 4: bottom anchor for scrolling */}

//         </div>

//       </div>

//       {/* INPUT */}
//       <div className="flex gap-4">

//         <input
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//           placeholder="Enter your message"
//           className="w-[600px] h-10 border px-3"
//         />
//       <div className="text-2xl">to</div>
//       <div className="w-60 h-10 border border-white text-center p-1 text-xl">{selectUser}</div>
//         <button
//           onClick={handleMessages}
//           className="w-32 text-xl bg-blue-500 hover:bg-blue-600 transition ease-in cursor-pointer text-white cursor-pointer rounded-xl "
//         >
//           Send
//         </button>

//       </div>

//     </div>
//   );
// }

// export default App;


import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/Homepage"
import {io} from "socket.io-client"
import ChatPage from "./pages/ChatPage"
import { useSocketStore } from './store/SocketContext';
import { ToastContainer, toast } from 'react-toastify';
import { useGlobalContext } from './store/GlobalContext';

function App() {
  const setSocket=useSocketStore((state)=>state.setSocket)
  const setSocketId=useSocketStore((state)=>state.setSocketId)
  const userName=useGlobalContext((state)=>state.userName)

  useEffect(()=>{
    const socket=io("http://localhost:3000")
    setSocket(socket);
    socket.on("connect",()=>{
      setSocketId(socket.id)
      toast.success(`Welcome ${userName}`)
    })

    return()=>{
      socket.disconnect();
    }
  },[])

  return (
    <BrowserRouter >
     <ToastContainer autoClose={2000} theme="dark" />
    <Routes>
      <Route path='/'  element={<HomePage />}  /> 
      <Route path='/Chat/:id'  element={<ChatPage />}  /> 
    </Routes>
    </BrowserRouter>
  )
}

export default App