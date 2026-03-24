import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [showWishlist, setShowWishlist] = useState(false);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const categories = ["all", ...new Set(products.map(p => p.category))];

  const filteredProducts = products
    .filter(p => category === "all" || p.category === category)
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()));

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, qty: (item.qty || 0) + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (!existing) return;

    if (existing.qty === 1) {
      setCart(cart.filter(item => item.id !== product.id));
    } else {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, qty: item.qty - 1 }
          : item
      ));
    }
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.find(item => item.id === product.id);

    if (exists) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="main">

      {/* LEFT */}
      <div className="left">

        {/* HEADER */}
        <div className="header">
          <h1>Shopping Cart</h1>
          <div className="cart-badge">🛒 {cartCount}</div>
        </div>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search products..."
          className="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* TOGGLE */}
        <div>
          <button onClick={() => setShowWishlist(false)}>Products</button>
          <button onClick={() => setShowWishlist(true)}>Wishlist ❤️</button>
        </div>

        {/* CATEGORIES */}
        {!showWishlist && (
          <div className="categories">
            {categories.map((c, i) => (
              <button key={i} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>
        )}

        {/* PRODUCTS */}
        <div className="products">
          {!showWishlist &&
            filteredProducts.map((p) => {
              const itemInCart = cart.find(item => item.id === p.id);
              const liked = wishlist.find(item => item.id === p.id);

              return (
                <div className="card" key={p.id}>
                  <img src={p.image} alt="" />
                  <h4>{p.title}</h4>
                  <p>₹ {p.price}</p>

                  <span
                    className="heart"
                    onClick={() => toggleWishlist(p)}
                  >
                    {liked ? "❤️" : "🤍"}
                  </span>

                  <div>
                    <button onClick={() => removeFromCart(p)}>-</button>
                    <span>{itemInCart ? itemInCart.qty : 0}</span>
                    <button onClick={() => addToCart(p)}>+</button>
                  </div>
                </div>
              );
            })}

          {showWishlist &&
            wishlist.map((p) => (
              <div className="card" key={p.id}>
                <img src={p.image} alt="" />
                <h4>{p.title}</h4>
                <p>₹ {p.price}</p>
              </div>
            ))}
        </div>
      </div>

      {/* RIGHT CART */}
      <div className="right">
        <h2>Cart 🛒</h2>

        {cart.length === 0 && <p>No items</p>}

        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <p>{item.title}</p>
            <p>₹{item.price} × {item.qty}</p>

            <div>
              <button onClick={() => removeFromCart(item)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => addToCart(item)}>+</button>
            </div>
          </div>
        ))}

        <h3>Total: ₹ {total.toFixed(2)}</h3>

        {cart.length > 0 && (
          <button onClick={() => alert("Order Placed!")}>
            Buy Now 🛍️
          </button>
        )}
      </div>
    </div>
  );
}

export default App;