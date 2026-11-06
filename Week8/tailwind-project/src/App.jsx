import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-around" }}>
        <div style={{ backgroundColor: "red" }}>hi</div>
        <div style={{ backgroundColor: "green" }}>hi</div>
        <div style={{ backgroundColor: "yellow" }}>hi</div>
      </div>
{/* 
corresponding code in tailwind  */}
      <div className='flex justify-center'>
        <div className ='bg-red-500'>hi</div>
        <div className ='bg-yellow-500'>hi</div>
        <div style={{ backgroundColor: "yellow" }}>hi</div>
      </div>

      <div className="grid grid-cols-3">
        <div style={{background: "green"}}>
          Hi there from the first div
        </div>
        <div style={{background: "red"}}>
          Hi there from the second div
        </div>
        <div style={{background: "pink"}}>
          Hi there from the third div
        </div>
      </div>
    </>
  )
}

export default App
