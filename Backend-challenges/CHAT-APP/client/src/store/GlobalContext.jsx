import { create } from "zustand";

const randomNames = [
  "ShadowByte",
  "NovaPulse",
  "PhantomCoder",
  "CyberRaven",
  "PixelNinja",
  "NeonSpecter",
  "EchoDrift",
  "VortexAce",
  "QuantumFox",
  "NightCipher",
  "LunarGlitch",
  "ZenStorm",
  "SilentNova",
  "DarkOrbit",
  "SolarPhantom",
  "ZeroSpectra",
  "BlazeVector",
  "GhostKernel",
  "NebulaRider",
  "StormPulse"
];

export const useGlobalContext=create((set)=>({
    userName: randomNames[Math.floor(Math.random()*randomNames.length)],
    roomId: "",
    to:"",
    setTo: (data)=>set({to:data}),
    setRoomId:(data)=>set({roomId:data}),
    setUserName: (name)=>set({userName:name})

}))