import React, { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from "gsap"
import { useGSAP } from "@gsap/react";


function App() {
  //multiple boxes in one ref
  const container = useRef(null);
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(".title", {
      y: 40,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
    });
    tl.from(".subtitle", {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
    });
    tl.from(".btn", {
      scale: 0.9,
      opacity: 0,
      duration: 0.4,
      ease: "power3.out",
    });
  }, { scope: container });
  return (
    <div ref={container} className="hero">
      <h1 className="title">Build Faster</h1>
      <p className="subtitle">Smooth animations</p>
      <button className="btn">Get Started</button>
    </div>
  )
}

export default App