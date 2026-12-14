import React from "react";
import "./Home.css";
import secure from "../assets/icons/shield.svg";
import clock from "../assets/icons/clock.svg";
import express from "../assets/icons/express-delivery.svg";
import electronics from "../assets/images/category/electronics.webp";
import beauty from "../assets/images/category/beauty.jpg";
import books from "../assets/images/category/books.jpeg";
import Arya from "../assets/images/category/fashion.jpeg";
import Roshan from "../assets/images/category/home-kitchen.webp";
import sports from "../assets/images/category/sports.jpeg";
import trending from "../assets/icons/trending.png";
import cart from '../assets/icons/cart.svg'

const products = [
  {
    id: 1,
    name: "boAt Rockerz 450",
    category: "Electronics",
    price: 1599,
    rating: 4.5,
    reviews: 1200,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
  {
    id: 2,
    name: "Noise ColorFit Pro 4",
    category: "Electronics",
    price: 2999,
    rating: 4.6,
    reviews: 2300,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
  {
    id: 3,
    name: "Red Tape Sneakers",
    category: "Fashion",
    price: 2099,
    rating: 4.5,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  },
  {
    id: 4,
    name: "Levi's Jeans",
    category: "Fashion",
    price: 2099,
    rating: 4.5,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
  },
  {
    id: 5,
    name: "boAt Airdopes 141",
    category: "Electronics",
    price: 1299,
    rating: 4.4,
    reviews: 3400,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500",
  },
  {
    id: 6,
    name: "iPhone 17 Pro Max",
    category: "Electronics",
    price: 124000,
    rating: 4.9,
    reviews: 2100,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
  },
  {
    id: 7,
    name: "Men's Casual Shirt",
    category: "Fashion",
    price: 899,
    rating: 4.3,
    reviews: 760,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500",
  },
  {
    id: 8,
    name: "Minimalist Table Lamp",
    category: "Home & Kitchen",
    price: 1199,
    rating: 4.5,
    reviews: 540,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
  },
];

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>
            Good Choices <br />
            <span> Great Prices. </span>
          </h1>
          <p>
            Everything You Need <br /> Delivered to your Door.
          </p>

          <div className="hero-buttons">
            <button className="shop-btn"> Shop Now ➡ </button>
            <button className="deal-btn"> Explore Deals </button>
          </div>

          {/* Hero Benefits */}
          <div className="hero-benefits">
            <div className="benefit-item">
              <img src={secure} alt="" />
              <p>100% Secure Payments</p>
            </div>
            <div className="benefit-item">
              <img src={clock} alt="" />
              <p>7 Days Easy Returns</p>
            </div>
            <div className="benefit-item">
              <img src={express} alt="" />
              <p>Fast & Free Delivery</p>
            </div>
          </div>
        </div>
      </section>

      <section className="category-section">
        <div className="section-heading">
          <h2>Shop By Catogory</h2>
          <a href="#">View All Categories →</a>
        </div>

        <div className="category-list">
          <div className="category-card electronics">
            <img src={electronics} alt="Electronics" />
            <h3>Electronics</h3>
            <p>1200+ Products</p>
          </div>

          <div className="category-card fashion">
            <img src={Arya} alt="Fashion" />
            <h3>Fashion</h3>
            <p>1800+ Products</p>
          </div>

          <div className="category-card home-kitchen">
            <img src={Roshan} alt="Home & Kitchen" />
            <h3>Home & Kitchen</h3>
            <p>950+ Products</p>
          </div>

          <div className="category-card beauty">
            <img src={beauty} alt="Beauty & Personal Care" />
            <h3>Beauty & Personal Care</h3>
            <p>750+ Products</p>
          </div>

          <div className="category-card sports">
            <img src={sports} alt="Sports & Fitness" />
            <h3>Sports & Fitness</h3>
            <p>600+ Products</p>
          </div>

          <div className="category-card books">
            <img src={books} alt="Books & Stationery" />
            <h3>Books & Stationery</h3>
            <p>500+ Products</p>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="trending-products-section" id="trending">
        <div className="trending-section-heading">
          <div className="trending-heading">
            <h2 className="trending-title">
              <span className="trending-icon">
                <img src={trending} alt="Trending" />
              </span>

              <span>
                {" "}
                Trending <strong>Now</strong>{" "}
              </span>
            </h2>

            <div className="trending-accent"></div>

            <p className="trending-subtitle">Most popular choices this week</p>
          </div>

          <a href="/products" className="trending-view-products">
            {" "}
            View All Products <span>→</span>{" "}
          </a>
        </div>

        <div className="trending-product-grid">
          {products.map((product) => (
            <div className="trending-product-card" key={product.id}>
              <div className="trending-product-image">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="trending-product-details">
                <div className="trending-product-meta">
                  <span className="trending-product-category">{product.category}</span>

                  <span className="trending-product-rating">
                    ⭐ {product.rating} ({product.reviews})
                  </span>
                </div>

                <h3>{product.name}</h3>

                <div className="trending-product-price">₹{product.price}</div>

                <div className="trending-product-actions">
                  <button className="trending-buy-now-button"> Buy Now </button>

                  <button className="trending-cart-button">
                    <img src={cart} alt="Cart" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;

// index.html --> main.jsx --> App.jsx -----> Home
//                                       |--> About
//                                       |--> Product
//                                       |--> Cart
//                                       |__> Contact

// App.css
