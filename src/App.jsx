import "./App.css";
import { useState } from "react";

function App() {

  const products = [
    {
      id: 1,
      name: "Laptop",
      price: "₹50,000",
      image: "https://via.placeholder.com/200"
    },
    {
      id: 2,
      name: "Mobile",
      price: "₹20,000",
      image: "https://via.placeholder.com/200"
    },
    {
      id: 3,
      name: "Headphones",
      price: "₹2,000",
      image: "https://via.placeholder.com/200"
    }
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>

      <nav className="navbar">
        <h2>🛒 Tamil Kumaran Store</h2>
        <h3>Cart: {cart.length}</h3>
      </nav>

      <h1 className="title">Featured Products</h1>

      <div className="products">

        {products.map((product) => (
          <div className="card" key={product.id}>

            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <p>{product.price}</p>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>

          </div>
        ))}

      </div>


      <h2>🛒 Cart Items</h2>

      {
        cart.map((item,index)=>(
          <p key={index}>
            {item.name} - {item.price}
          </p>
        ))
      }

    </div>
  );
}

export default App;