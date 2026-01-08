import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hello </h1>
      <img src={reactLogo} alt="" />
      <img src={viteLogo} alt="" />
      <p>{count}</p>
    </>
  )
}

export default App
