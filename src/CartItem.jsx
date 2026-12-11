import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity, selectCartTotal, selectCartCount } from './CartSlice.jsx';

export default function CartItem({ onContinueShopping }) {
  const items = useSelector(state => state.cart.items);
  const total = useSelector(selectCartTotal);
  const count = useSelector(selectCartCount);
  const dispatch = useDispatch();
  const [checkout, setCheckout] = useState(false);
  const changeQuantity = (item, delta) => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + delta }));
  return <main className="cart-page">
    <div className="page-heading"><h1>Shopping Cart</h1><p>{count} plants selected</p></div>
    <div className="cart-layout"><section className="cart-items">
      {items.length === 0 && <p>Your cart is empty. Continue shopping to find a plant.</p>}
      {items.map(item => <article key={item.id} className="cart-item">
        <img src={item.id === 'catnip' ? import.meta.env.BASE_URL + 'images/catnip.svg' : item.image} alt={item.name} onError={event => { if (!event.currentTarget.src.endsWith('/' + item.id + '.svg')) event.currentTarget.src = import.meta.env.BASE_URL + 'images/' + item.id + '.svg'; }} />
        <div className="cart-details"><h2>{item.name}</h2><p>Unit price: ${item.price.toFixed(2)}</p>
          <div className="quantity"><button aria-label={'Decrease ' + item.name} onClick={() => changeQuantity(item,-1)}>−</button><span>{item.quantity}</span><button aria-label={'Increase ' + item.name} onClick={() => changeQuantity(item,1)}>+</button></div>
        </div>
        <div className="line-total"><span>Total: ${(item.price * item.quantity).toFixed(2)}</span><button className="delete" onClick={() => dispatch(removeItem(item.id))}>Delete</button></div>
      </article>)}
    </section>
    <aside className="summary"><h2>Order summary</h2><p>Total plants: {count}</p><h3>Total Cart Amount: ${total.toFixed(2)}</h3>
      <button className="primary" onClick={() => setCheckout(true)}>Checkout</button>
      {checkout && <p role="status">Coming Soon! Checkout is not available yet.</p>}
      <button className="secondary" onClick={onContinueShopping}>Continue Shopping</button>
    </aside></div>
  </main>;
}
