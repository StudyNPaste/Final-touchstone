import React from 'react'
import './CSS/Community.css'

export const Community = () => {
  return (
    <div className='community'>
        <h2>What Our Customers Say</h2>
        <div className='testimonials'>
            <div className='testimonial'>
                <i><p>“This is hands down my favorite local bookstore. The staff always has great recommendations, and I love the cozy feel of the shop. I even discovered my new favorite author thanks to their curated picks!”</p></i>
                <h4>- Jasmine R.</h4>
            </div>
            <div className='testimonial'>
                <i><p>“I ordered a custom book bundle as a gift, and it was absolutely perfect. Thoughtful selections, fast service, and beautiful packaging. My friend loved it!”</p></i>
                <h4>- Carlos M.</h4>
            </div>
            <div className='testimonial'>
                <i><p>“The member rewards program is such a bonus — I’ve already gotten discounts and early access to a new release I was dying to read. Feels great to support a store that gives back to its readers.”</p></i>
                <h4>- Alyssa T.</h4>
            </div>
        </div>
        <h2>Our Work in the Community</h2>
        <div className='com-involvement'>
            <div className='involvement'>
                <h4>Monthly Book Drive for Local Schools</h4>
                <p>Every month, we collect gently used books to donate to nearby elementary and middle schools, helping build classroom libraries and spark a love for reading in kids.</p>
            </div>
            <div className='involvement'>
                <h4>Local Author Spotlight Events</h4>
                <p>We host free in-store events featuring authors from our own community — including book signings, Q&A sessions, and writing workshops for aspiring creatives of all ages.</p>
            </div>
            <div className='involvement'>
                <h4>Partnerships with Youth Programs</h4>
                <p>A portion of every purchase goes toward supporting youth literacy programs in our city. We also volunteer time and resources to after-school reading clubs.</p>
            </div>
        </div>
        <h2>Events and Collaborations</h2>
        <div className='events'>
            <p>We love bringing our community together through inspiring events and creative partnerships.</p>
            <p> One exciting event on the horizon is a large-scale gathering where readers, authors, and local vendors come together to celebrate books. Expect storytime sessions, exclusive discounts, author meet-and-greets, and fun activities for all ages.</p>
            <h4>Want to collaborate or host an event with us?</h4>
            <p>Reach out anytime — we'd love to hear your ideas!</p>
            <p>Contact us at: bhbookstore@gmail.com</p>
        </div>
    </div>
  )
}
