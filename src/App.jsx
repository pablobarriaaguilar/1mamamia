import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Footer from './components/Footer'
import Home from './components/Home'
import Nav from './components/Nav'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Nav />
        <div>
        <Home />
      </div>



      <div>

        <Footer />
      </div>
      
    </>
  )
}

export default App
