import { Routes, Route, NavLink } from 'react-router-dom'
import { useState } from 'react'
import Home from './pages/Home.jsx'
import Courses from './pages/Courses.jsx'
import Contact from './pages/Contact.jsx'
import About from './pages/About.jsx'
import Profile from './pages/Profile.jsx'


export default function App() {
  const [dark, setDark] = useState(false)
  const toggle = () => setDark(d => !d)

  const linkStyle = ({ isActive }) => ({
    fontWeight: isActive ? '700' : '400',
    textDecoration: 'none'
  })

  return (
    <div className={dark ? 'dark' : ''} style={{ minHeight: '100vh' }}>
      <nav className="topnav">
        <NavLink to="/" style={linkStyle}>Home</NavLink>
        <NavLink to="/courses" style={linkStyle}>Courses</NavLink>
        <NavLink to="/about" style={linkStyle}>About</NavLink>
        <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
        <NavLink to="/profile" style={linkStyle}>Profile</NavLink>
        

        <button onClick={toggle} className="toggle">{dark ? 'Light' : 'Dark'} Mode</button>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          

        </Routes>
      </main>
    </div>
  )
}