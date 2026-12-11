import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartCount } from './CartSlice.jsx';
import CartItem from './CartItem.jsx';

export const plantsArray = [
  {
    "category": "Air Purifying Plants",
    "plants": [
      {
        "name": "Snake Plant",
        "image": "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
        "price": 15,
        "id": "snake-plant",
        "description": "Upright patterned leaves and a compact footprint."
      },
      {
        "name": "Spider Plant",
        "image": "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
        "price": 12,
        "id": "spider-plant",
        "description": "Arching striped leaves that suit hanging baskets."
      },
      {
        "name": "Peace Lily",
        "image": "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg",
        "price": 18,
        "id": "peace-lily",
        "description": "Glossy foliage and elegant white blooms."
      },
      {
        "name": "Boston Fern",
        "image": "https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg",
        "price": 20,
        "id": "boston-fern",
        "description": "Soft feathery fronds for a humid room."
      },
      {
        "name": "Rubber Plant",
        "image": "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg",
        "price": 17,
        "id": "rubber-plant",
        "description": "Large glossy leaves and a bold silhouette."
      },
      {
        "name": "Aloe Vera",
        "image": "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
        "price": 14,
        "id": "aloe-vera",
        "description": "A sculptural succulent with fleshy leaves."
      }
    ]
  },
  {
    "category": "Aromatic Fragrant Plants",
    "plants": [
      {
        "name": "Lavender",
        "image": "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "price": 20,
        "id": "lavender",
        "description": "Purple flower spikes with a distinctive fragrance."
      },
      {
        "name": "Jasmine",
        "image": "https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "price": 18,
        "id": "jasmine",
        "description": "Delicate white blossoms and a sweet scent."
      },
      {
        "name": "Rosemary",
        "image": "https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg",
        "price": 15,
        "id": "rosemary",
        "description": "A fragrant herb with needle-like leaves."
      },
      {
        "name": "Mint",
        "image": "https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg",
        "price": 12,
        "id": "mint",
        "description": "Fresh green leaves for a bright kitchen."
      },
      {
        "name": "Lemon Balm",
        "image": "https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg",
        "price": 14,
        "id": "lemon-balm",
        "description": "Citrus-scented foliage for a sunny windowsill."
      },
      {
        "name": "Hyacinth",
        "image": "https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg",
        "price": 22,
        "id": "hyacinth",
        "description": "Colorful clusters of scented spring flowers."
      }
    ]
  },
  {
    "category": "Insect Repellent Plants",
    "plants": [
      {
        "name": "Oregano",
        "image": "https://cdn.pixabay.com/photo/2015/05/30/21/20/oregano-790702_1280.jpg",
        "price": 10,
        "id": "oregano",
        "description": "A compact herb with small aromatic leaves."
      },
      {
        "name": "Marigold",
        "image": "https://cdn.pixabay.com/photo/2022/02/22/05/45/marigold-7028063_1280.jpg",
        "price": 8,
        "id": "marigold",
        "description": "Cheerful orange and yellow flowers."
      },
      {
        "name": "Geraniums",
        "image": "https://cdn.pixabay.com/photo/2012/04/26/21/51/flowerpot-43270_1280.jpg",
        "price": 20,
        "id": "geraniums",
        "description": "Bright blooms and gently scented foliage."
      },
      {
        "name": "Basil",
        "image": "https://cdn.pixabay.com/photo/2016/07/24/20/48/tulsi-1539181_1280.jpg",
        "price": 9,
        "id": "basil",
        "description": "A sunny-window herb with fragrant green leaves."
      },
      {
        "name": "Peppermint",
        "image": "https://cdn.pixabay.com/photo/2017/07/12/12/23/peppermint-2496773_1280.jpg",
        "price": 13,
        "id": "peppermint",
        "description": "Aromatic foliage with a cooling mint scent."
      },
      {
        "name": "Catnip",
        "image": "https://cdn.pixabay.com/photo/2015/07/02/21/55/cat-829681_1280.jpg",
        "price": 13,
        "id": "catnip",
        "description": "A leafy herb that thrives in a bright spot."
      }
    ]
  }
];
const fallback = id => import.meta.env.BASE_URL + 'images/' + id + '.svg';
export default function ProductList({ page, navigate }) {
  const items = useSelector(state => state.cart.items);
  const count = useSelector(selectCartCount);
  const dispatch = useDispatch();
  return <>
    <header className="navbar">
      <button className="brand" onClick={() => navigate('home')}>Paradise Nursery <small>Where Green Meets Serenity</small></button>
      <nav aria-label="Main navigation">
        <button onClick={() => navigate('home')}>Home</button>
        <button aria-current={page === 'plants' ? 'page' : undefined} onClick={() => navigate('plants')}>Plants</button>
        <button aria-current={page === 'cart' ? 'page' : undefined} onClick={() => navigate('cart')} className="cart-link" aria-label={'Cart, ' + count + ' items'}>
          <svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 3h3l3 13h11l3-9H6"/><circle cx="9" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></svg>
          Cart <span className="count" aria-live="polite">{count}</span>
        </button>
      </nav>
    </header>
    {page === 'cart' ? <CartItem onContinueShopping={() => navigate('plants')} /> :
      <main className="catalog">
        <div className="page-heading"><h1>Explore our plants</h1><p>Find your next favorite houseplant.</p></div>
        {plantsArray.map(group => <section key={group.category} className="category">
          <h2>{group.category}</h2>
          <div className="product-grid">
          {group.plants.map(plant => {
            const added = items.some(item => item.id === plant.id);
            return <article className="product-card" key={plant.id}>
              <img src={plant.id === 'catnip' ? fallback(plant.id) : plant.image} alt={plant.name} onError={event => { event.currentTarget.onerror = null; if (!event.currentTarget.src.endsWith('/' + plant.id + '.svg')) event.currentTarget.src = fallback(plant.id); }} loading="lazy" />
              <div className="product-info"><h3>{plant.name}</h3><p>{plant.description}</p>
              <div className="product-actions"><strong>${plant.price.toFixed(2)}</strong><button className="primary" disabled={added} onClick={() => dispatch(addItem(plant))}>{added ? 'Added to Cart' : 'Add to Cart'}</button></div></div>
            </article>;
          })}
          </div>
        </section>)}
      </main>}
  </>;
}
