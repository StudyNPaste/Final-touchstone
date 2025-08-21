import React from 'react'
import eat from '../Components/Assets/eat.png'
import stickers from '../Components/Assets/stickers.png'
import curbside from '../Components/Assets/curbside.png'
import early from '../Components/Assets/early.png'
import monthly from '../Components/Assets/monthly.png'
import rewards from '../Components/Assets/rewards.png'
import { Link } from 'react-router-dom'
import './CSS/Home.css'


export const Home = () => {
  return (
    <div>
        <div className='shopping-promos'>
            <div className='promo'>
                <h4>Buy 2 get 1 Free!</h4>
                <p>By any two items and get a third one FREE!</p>
            </div>
            <div className='promo'>
                <h4>Weekend Flash Sale - 15% off all TITLES!</h4>
                <p>This weekend only get 15% off every book in the store!</p>
            </div>
            <div className='promo'>
                <h4>Free shipping on orders over $35</h4>
                <p>Get free shipping on orders over $35!</p>
            </div>
        </div>
        <div className='hero'>
            <div className='hero-left'>
                <h1 id='hero-title'>Discover Your Next Favorite Book</h1>
                <p id='hero-text'>Explore a handpicked selection of captivating reads for every taste and mood. Let every page take you on a journey you’ll never forget.</p>
                <a id='hero-btn' href="./books">Browse Books</a>
            </div>
            <div className='hero-right'>
                <img id='hero-img' src={stickers} alt="" />
            </div>
        </div>
        <div className="shopping-categories">
            <ul>
                <Link to="/books"><li className="categories">Best-Sellers</li></Link>
                <Link to="/books"><li className="categories">Horror</li></Link>
                <Link to="/books"><li className="categories">Drama</li></Link>
                <Link to="/books"><li className="categories">Romance</li></Link>
                <Link to="/books"><li className="categories">Kids</li></Link>
                <Link to="/books"><li className="categories">Clearance</li></Link>
            </ul>
        </div>
        <div className='perks'>
            <div className='perks-left'>
                <div className='perk'>
                    <img className='perk-img' src={curbside} alt="" />
                    <h4>Curbside Pickup</h4>
                </div>
                <div className='perk'>
                    <img className='perk-img' src={rewards} alt="" />
                    <h4>Members Reward Program</h4>
                </div>
                <div className='perk'>
                    <img className='perk-img' src={monthly} alt="" />
                    <h4>Monthly Giveaways</h4>
                </div>
                <div className='perk'>
                    <img className='perk-img' src={early} alt="" />
                    <h4>Early Access to New Releases</h4>
                </div>
            </div>
            <div className='perks-right'>
                <img id='perks-right-img' src={eat} alt="" />
            </div>
        </div>
    </div>
  )
}
