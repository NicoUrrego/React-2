import { useState } from 'react'
import './App.css'
import Estado from './estado'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Estado />
    </>
  )
}

export default App
