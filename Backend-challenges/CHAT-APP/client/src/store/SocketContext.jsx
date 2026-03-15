import {create} from "zustand"

export const useSocketStore=create((set)=>({
    socket: null,
    socketId: null,
    setSocket: (socket) => set({socket}),
    setSocketId: (id)=>set({socketId: id})
}))