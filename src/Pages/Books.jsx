import React, {useState, useEffect} from 'react'
import inventory from '../Data/inventory'
import './CSS/Books.css'

export const Books = () => {
    const [cartItems, setCartItems] = useState([]);
    const [showCart, setShowCart] = useState(false);

    useEffect(() => {
        const storedCart = JSON.parse(sessionStorage.getItem('cart')) || [];
        setCartItems(storedCart);
    }, []);

    const addToCart = (item) => {
        const updatedCart = [...cartItems, item];
        setCartItems(updatedCart);
        sessionStorage.setItem('cart', JSON.stringify(updatedCart));
        alert('Item added to cart');
    };

    const viewCart = () => {
        setShowCart(!showCart);
    };

    const clearCart = () => {
        sessionStorage.removeItem('cart');
        alert('Cart cleared!');
        setCartItems([]);
    };

    const processOrder = () => {
        if(!cartItems || cartItems.length === 0) {
            alert('Your cart is empty.');
            return;
        }
        alert('Order processed successfully!');
        sessionStorage.removeItem('cart');
        setCartItems([]);
    };

  return (
    <div>
        <div className="cart-section">
            <button className='cart-btn'  onClick={viewCart}>View Cart</button>

            {showCart && (
            <div className="cart">
                <h3>Your Cart</h3>
                {cartItems.length === 0 ? (<p>Your cart is empty.</p>) : (
                <ul id='item'>
                    {cartItems.map((item, index) => (
                        <li key={index}>{item.name}</li>
                    ))}
                </ul>
                )}
                <button id='clear' onClick={clearCart}>Clear Cart</button>
                <button id='order' onClick={processOrder}>Process Order</button>
            </div>
            )}
        </div>
        <h1 className='books-title'>Our Collection</h1>
        <div className="item-container">
            {inventory.map((item) => (
                <div key={item.id} className="item-box">
                    <img src={item.image} alt={item.name} className="item-image" />
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <button className='add-btn' onClick={() =>addToCart(item)}>Add to Cart</button>
                </div>
            ))}
        </div>
    </div>
  )
}
