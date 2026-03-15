import { useState } from 'react'
import reactLogo from './assets/react.svg'
import sunset from '../src/assets/SUNSET.png'
import tommy from '../src/assets/Tommy.png'
import logo from '../src/assets/LOGO.png'
import quote from '../src/assets/money-power-respect.png'
import night from '../src/assets/night.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <div className="w-full h-screen relative overflow-hidden">
        <img
          src={night}
          className="absolute  inset-0 w-full h-full object-cover"
        />
        <img
          src={tommy}
          className="absolute w-12 h-12 right-90 bottom-70 scale-[20] object-contain"
        />
        <img
          src={logo}
          className="absolute w-100 h-100 opacity-50  inset-0  object-contain"
        />
        <img
          src={quote}
          className="absolute w-40  bottom-0 left-185 opacity-50 scale-[1.6]  object-contain"
        />
      </div>




    </>
  )
}

export default App
