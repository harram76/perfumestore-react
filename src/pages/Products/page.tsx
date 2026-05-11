import { useState } from 'react';
import { useCart } from '../../context/CartContext';

const products = [
  { id: 1, name: 'Royal Oud',    desc: 'Luxurious Arabic fragrance',      img: '/images/Royal Oud.jpg'    },
  { id: 2, name: 'Dauntless',    desc: 'Warm & spicy long-lasting scent', img: '/images/Dauntless.jpg'    },
  { id: 3, name: 'Dapper',       desc: 'Deep musk with sweet notes',      img: '/images/Dapper.jpg'       },
  { id: 4, name: 'Floral Test',  desc: 'Fresh floral with golden touch',  img: '/images/Floral Test.jpg'  },
  { id: 5, name: 'Prime',        desc: 'Rich amber with sweet base',      img: '/images/Prime.jpg'        },
  { id: 6, name: 'Belliza',      desc: 'Cool, refreshing, long-lasting',  img: '/images/Belliza.jpg'      },
  { id: 7, name: 'Moonlight',    desc: 'Soft & dreamy night fragrance',   img: '/images/Moonlight.jpg'    },
  { id: 8, name: 'Nashwa',       desc: 'Elegant oriental blend',          img: '/images/Nashwa.jpg'       },
  { id: 9, name: 'Rose Vanilla', desc: 'Sweet rose with vanilla warmth',  img: '/images/Rose Vanilla.jpg' },
];

export default function Products() {
  const { cartItems, addToCart, removeFromCart, clearCart, totalCount } = useCart();
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      {/* ── Page header row with cart icon ── */}
      <div className="products-header">
        <h1 className="page-title" style={{ margin: 0 }}>Our Premium Perfumes</h1>

        {/* Cart icon button */}
        <button className="cart-icon-btn" onClick={() => setCartOpen((o) => !o)} aria-label="Open cart">
          <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.4 7h12.8M7 13H5.4M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z" />
          </svg>
          {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
        </button>
      </div>

      {/* ── Cart dropdown panel ── */}
      {cartOpen && (
        <div className="cart-panel">
          <div className="cart-panel-header">
            <h3>Your Cart ({totalCount} item{totalCount !== 1 ? 's' : ''})</h3>
            <button className="cart-close-btn" onClick={() => setCartOpen(false)}>✕</button>
          </div>

          {cartItems.length === 0 ? (
            <p className="cart-empty">Your cart is empty.</p>
          ) : (
            <>
              <ul className="cart-list">
                {cartItems.map((item) => (
                  <li key={item.id} className="cart-list-item">
                    <img src={item.img} alt={item.name} className="cart-item-img" />
                    <div className="cart-item-info">
                      <span className="cart-item-name">{item.name}</span>
                      <span className="cart-item-qty">Qty: {item.qty}</span>
                    </div>
                    <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </li>
                ))}
              </ul>
              <button className="link-button cart-clear-btn" onClick={clearCart}>Clear Cart</button>
            </>
          )}
        </div>
      )}

      {/* ── Products grid ── */}
      <div className="products-container">
        {products.map((p) => (
          <div className="product-box" key={p.id}>
            <img src={p.img} alt={p.name} className="product-img" />
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <button
              className="add-cart-btn"
              onClick={() => addToCart({ id: p.id, name: p.name, desc: p.desc, img: p.img })}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
