import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { AppProvider } from './Context/AppContext'
import Navbar from './Component/Navbar'

function App() {
  return (
    <AppProvider>
      <Navbar/>
    </AppProvider>
  )
}

export default App
