import React from 'react'
import './CSS/Contact.css'

export const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault()

        const name = document.getElementById('name').value
        const email = document.getElementById('email').value
        const phone = document.getElementById('phone').value
        const message = document.getElementById('message').value
        const customOrder = document.getElementById('custom').checked

        const formData = {name,email,phone,message,customOrder}

        localStorage.setItem('contactData', JSON.stringify(formData))
        console.log(formData)
        alert('Your message has been submitted.')

        document.getElementById('contact-form').reset()
    }
  return (
    <div className='contact'>
        <div className='about'>
            <h2>About Us</h2>
            <p>Book Haven Bookstore is a local treasure for book enthusiasts, offering a diverse selection of books, magazines, journals, and office supplies. With a deep-rooted commitment to fostering literary exploration and a love for reading, it is embarking on the creation of an online presence that mirrors its dedication to the world of words. Serving a broad audience of book lovers and knowledge seekers, its central goal is to amplify its visibility, cultivate a vibrant literary community, and simplify the process of book inquiries and purchases. Its target audience comprises avid readers, students, and individuals in search of high-quality reading materials and office essentials. Book Haven Bookstore’s website theme revolves around celebrating the written word, creating an inviting digital space that encourages literary discovery, and supporting intellectual growth.</p>
        </div>
        <div className='hours'>
            <h2>Business Hours</h2>
            <div className='days-time'>
                <div className='days'>
                    <p>Monday - Friday</p>
                    <p>Saturday</p>
                    <p>Sunday</p>
                </div>
                <div className='time'>
                    <p>9am - 8pm</p>
                    <p>10am - 6pm</p>
                    <p>11am - 5pm</p>
                </div>
            </div>
        </div>
        <div id='line-break'></div>
        <div className='form-container'>
            <h2>Contact Us</h2>
            <form id='contact-form' onSubmit={handleSubmit}>
                <label htmlFor="name">Name: </label>
                <input type="text" id='name'required/>

                <label htmlFor="contact-email">Email: </label>
                <input  type="email" id='contact-email' required/>

                <label htmlFor="phone">Phone Number: </label>
                <input type="tel" id='phone' required/>

                <label htmlFor="message">Feedback / Order Infomation:</label>
                <textarea id="message" rows="3" required></textarea>

                <label htmlFor='custom'>Custom Order Request</label>
                <input type="checkbox" id="custom" />

                <div className='form-btns'>
                    <button className='form-btn' type="submit">Submit</button>
                    <button className='form-btn' type="reset">Clear Form</button>
                </div>
            </form>
        </div>
    </div>
  )
}
