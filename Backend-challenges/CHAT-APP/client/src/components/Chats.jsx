import React from "react";
import { useSocketStore } from "../store/SocketContext";
function Chats({ msg }) {
  const socketId=useSocketStore((state)=>state.socketId)
  
  return (
    <div className={`flex w-full mb-2 ${msg.sender==socketId ? "justify-end" : "justify-start"}`}>

      <div className={`flex flex-col max-w-[75%] md:max-w-md ${msg.sender==socketId ? "items-end" : "items-start"}`}>
        
        {/* Sender Name */}
        {msg.sender && (
          <span className="text-[11px] text-gray-400 font-medium ml-1 mb-1 tracking-wide uppercase">
            {msg.userName}
          </span>
        )}

        {/* Message Bubble */}
        <div
          className={`px-5 py-3.5 rounded-2xl text-[15px] leading-relaxed shadow-lg relative group
          ${msg.sender==socketId 
            ? "bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-tr-sm shadow-[0_5px_15px_rgba(79,70,229,0.2)]" 
            : "bg-white/10 text-gray-100 border border-white/5 backdrop-blur-md rounded-tl-sm"}`}
        >
          {msg.message}
          
          {/* Time (appears inside bubble at bottom right, or outside. Let's do outside for cleaner look) */}
        </div>

        {/* Timestamp */}
        <span className={`text-[10px] text-gray-500 mt-1 font-medium ${msg.sender==socketId ? "mr-1" : "ml-1"}`}>
          {msg.time}
        </span>

      </div>

    </div>
  );
}

export default Chats;