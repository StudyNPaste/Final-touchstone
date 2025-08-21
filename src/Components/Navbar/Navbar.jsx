import React, {useState} from 'react'
import './Navbar.css'
import logo from '../Assets/logo.png'
import hamburger from '../Assets/hamburger.png'
import { Link } from 'react-router-dom'



export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className='navbar'>
      <div className='logo-text'>
        <img className='logo' src={logo} alt="" />
        <h1 className='nav-logo-text'>Book Haven Bookstore</h1>
      </div>
      <img className='hamburger' onClick={() => setIsOpen(!isOpen)} src={hamburger} alt="" />
      <ul className={`links ${isOpen ? 'open' :''}`}>
        <Link to='./'><li className='link'>Home</li></Link>
        <Link to='./books'><li className='link'>Books</li></Link>
        <Link to='./contact'><li className='link'>Contact</li></Link>
        <Link to='./community'><li className='link'>Community</li></Link>
      </ul>
    </div>
  )
}
