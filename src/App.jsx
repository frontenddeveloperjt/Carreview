import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Home from './pages/Home'
import ModelsList from './pages/ModelsList'
import ModelPage from './pages/ModelPage'
import Admin from './pages/Admin'

export default function App(){
  return (
    <div className="app-root">
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/models">Models</Link>
        <Link to="/admin">Admin</Link>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<PageWrapper><Home/></PageWrapper>} />
          <Route path="/models" element={<PageWrapper><ModelsList/></PageWrapper>} />
          <Route path="/models/:slug" element={<PageWrapper><ModelPage/></PageWrapper>} />
          <Route path="/admin" element={<PageWrapper><Admin/></PageWrapper>} />
        </Routes>
      </main>
    </div>
  )
}

function PageWrapper({children}){
  return (
    <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} exit={{opacity:0}} transition={{duration:0.35}}>
      {children}
    </motion.div>
  )
}
