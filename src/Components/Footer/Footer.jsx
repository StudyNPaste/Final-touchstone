import React from 'react'
import { Link } from 'react-router-dom'
import footlogo from '../Assets/logo.png'
import instagram from '../Assets/instagram.png'
import facebook from '../Assets/facebook.png'
import twitter from '../Assets/twitter.png'
import './Footer.css'


export const Footer = () => {
    const handleSub = (e) => {
        e.preventDefault()
        alert('Thank you for subscribing!')
    }

  return (
    <div className='foot-container'>
        <div className='hours-social'>
            <div className='logo-hours'>
                <div>
                    <img id='footer-logo' src={footlogo} alt="" />
                </div>
                <div className='foot-hours'>
                    <h4>Hours of Operation</h4>
                    <div className='foot-days'>
                        <p>Monday - Friday</p>
                        <p>9am - 8pm</p>
                    </div>
                    <div className='foot-days'>
                        <p>Saturday</p>
                        <p>10am - 6pm</p>
                    </div>
                    <div className='foot-days'>
                        <p>Sunday</p>
                        <p>11am - 5pm</p>
                    </div>
                </div>
            </div>
            <div>
                <form className="newsletter" onSubmit={handleSub}>
                    <label id='form-text' for="email">Subscribe to our newsletter</label>
                    <div className="form-input">
                        <input type="email" id="email" name="email" placeholder="Enter your email..." required />
                        <button id='sub-btn' type="submit">Subscribe</button>
                    </div>
                </form>
            </div>
            <div className='social-container'>
                <img className='social' src={facebook} alt="" />
                <img className='social' src={twitter} alt="" />
                <img className='social' src={instagram} alt="" />
            </div>
        </div>
        <div >
            <ul className='footer-links'>
                <Link to='./'><li className='foot-link'>Home</li></Link>
                <Link to='./books'><li className='foot-link'>Books</li></Link>
                <Link to='./contact'><li className='foot-link'>Contact</li></Link>
                <Link to='./community'><li className='foot-link'>Community</li></Link>
            </ul>
        </div>
    </div>
  )
}
