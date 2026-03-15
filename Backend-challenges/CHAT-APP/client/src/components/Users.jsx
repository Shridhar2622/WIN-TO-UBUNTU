import React from "react";
import { useSocketStore } from "../store/SocketContext";
import { useGlobalContext } from "../store/GlobalContext";
function Users({ users, selectedUser, setSelectedUser }) {
  const socketId=useSocketStore((state)=>state.socketId)

  return (
    <div className="w-80 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl hidden md:flex flex-col overflow-hidden shadow-2xl">

      <div className="h-20 flex items-center px-8 border-b border-white/10 bg-black/10">
        <h2 className="text-xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-fuchsia-400">
          JUST-CHAT
        </h2>
      </div>

      <div className="flex flex-col p-4 gap-2 overflow-y-auto">

        {users && users.map((user) => {
          const isActive = selectedUser.userId === user.socketId;
          return (
            <div
              key={user.socketId}
              onClick={() => setSelectedUser(prev=>({...prev,user:user.userName,userId:user.socketId}))}
              className={`px-5 py-4 rounded-2xl cursor-pointer transition-all duration-300 flex items-center gap-4 group
                ${isActive ? "bg-indigo-600/20 border border-indigo-500/30" : "hover:bg-white/5 border border-transparent"}
              `}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold text-lg transition-all duration-300
                ${isActive ? "bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.5)]" : "bg-white/10 text-gray-300 group-hover:bg-white/20"}`}>
                {
                user.userName.charAt(0)
                }
              </div>
              <span className={`font-medium flex-1 tracking-wide text-[15px] ${isActive ? "text-white" : "text-gray-300 group-hover:text-white"}`}>
                {
                  (user.socketId==socketId)?
                user.userName+" "+"(you)": user.userName
                }
              </span>
             {user.userName!="Everyone" ? <span className="text-green-400 text-[12px] drop-shadow-[0_0_5px_#05df72] drop-shadow-[0_0_10px_#05df72]">online</span> : ""}
            </div>
          );
        })}

      </div>

    </div>
  );
}

export default Users;