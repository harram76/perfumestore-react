import { useCart } from '../../context/CartContext';

const products = [
  { id: 1, name: 'Royal Oud',   desc: 'Luxurious Arabic fragrance',      img: '/images/Royal Oud.jpg'   },
  { id: 2, name: 'Dauntless',   desc: 'Warm & spicy long-lasting scent', img: '/images/Dauntless.jpg'   },
  { id: 3, name: 'Dapper',      desc: 'Deep musk with sweet notes',      img: '/images/Dapper.jpg'      },
  { id: 4, name: 'Floral Test', desc: 'Fresh floral with golden touch',  img: '/images/Floral Test.jpg' },
  { id: 5, name: 'Prime',       desc: 'Rich amber with sweet base',      img: '/images/Prime.jpg'       },
  { id: 6, name: 'Belliza',     desc: 'Cool, refreshing, long-lasting',  img: '/images/Belliza.jpg'     },
];

export default function FeaturedProducts() {
  const { addToCart, totalCount } = useCart();

  return (
    <section className="page">
      <h2 className="section-title">Featured Perfumes</h2>
      {totalCount > 0 && (
        <p style={{ textAlign: 'center', marginBottom: '10px', fontWeight: 500 }}>
          Cart: {totalCount} item{totalCount > 1 ? 's' : ''}
        </p>
      )}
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
    </section>
  );
}
