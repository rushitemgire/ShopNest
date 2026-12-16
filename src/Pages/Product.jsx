import React, { useState } from "react";
import "./Product.css";

const products = [
  {
    id: 1,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
  },
  {
    id: 2,
    name: "boAt Rockerz 450 Headphones",
    category: "Electronics",
    price: "1,599",
    originalPrice: "2,999",
    rating: 4.5,
    reviews: 1200,
    discount: "47%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    id: 3,
    name: "Apple MacBook Air",
    category: "Electronics",
    price: "89,999",
    originalPrice: "99,999",
    rating: 4.8,
    reviews: 950,
    discount: "10%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",
  },
  {
    id: 4,
    name: "Noise ColorFit Smart Watch",
    category: "Electronics",
    price: "2,499",
    originalPrice: "4,999",
    rating: 4.3,
    reviews: 2100,
    discount: "50%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 5,
    name: "Canon DSLR Camera",
    category: "Electronics",
    price: "45,999",
    originalPrice: "52,999",
    rating: 4.6,
    reviews: 780,
    discount: "13%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
  },
  {
    id: 6,
    name: "Men's Casual Cotton T-Shirt",
    category: "Fashion",
    price: "499",
    originalPrice: "999",
    rating: 4.2,
    reviews: 650,
    discount: "50%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
  },
  {
    id: 7,
    name: "Women's Stylish Handbag",
    category: "Fashion",
    price: "1,299",
    originalPrice: "2,499",
    rating: 4.5,
    reviews: 890,
    discount: "48%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
  },
  {
    id: 8,
    name: "Men's Running Shoes",
    category: "Fashion",
    price: "1,899",
    originalPrice: "3,499",
    rating: 4.4,
    reviews: 1450,
    discount: "46%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
  {
    id: 9,
    name: "Women's Casual Sneakers",
    category: "Fashion",
    price: "1,499",
    originalPrice: "2,999",
    rating: 4.3,
    reviews: 920,
    discount: "50%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600",
  },
  {
    id: 10,
    name: "Classic Men's Wrist Watch",
    category: "Fashion",
    price: "2,199",
    originalPrice: "3,999",
    rating: 4.6,
    reviews: 730,
    discount: "45%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",
  },
  {
    id: 11,
    name: "Modern Wooden Table Lamp",
    category: "Home",
    price: "899",
    originalPrice: "1,499",
    rating: 4.2,
    reviews: 420,
    discount: "40%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
  },
  {
    id: 12,
    name: "Comfortable Sofa",
    category: "Home",
    price: "24,999",
    originalPrice: "32,999",
    rating: 4.7,
    reviews: 310,
    discount: "24%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
  },
  {
    id: 13,
    name: "Decorative Indoor Plant",
    category: "Home",
    price: "599",
    originalPrice: "999",
    rating: 4.3,
    reviews: 560,
    discount: "40%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600",
  },
  {
    id: 14,
    name: "Modern Ceramic Coffee Mug",
    category: "Home",
    price: "299",
    originalPrice: "499",
    rating: 4.1,
    reviews: 380,
    discount: "40%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600",
  },
  {
    id: 15,
    name: "Premium Bedsheet Set",
    category: "Home",
    price: "1,199",
    originalPrice: "1,999",
    rating: 4.4,
    reviews: 670,
    discount: "40%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600",
  },
  {
    id: 16,
    name: "Men's Sunglasses",
    category: "Accessories",
    price: "799",
    originalPrice: "1,499",
    rating: 4.2,
    reviews: 490,
    discount: "47%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
  },
  {
    id: 17,
    name: "Leather Wallet",
    category: "Accessories",
    price: "599",
    originalPrice: "999",
    rating: 4.3,
    reviews: 850,
    discount: "40%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
  },
  {
    id: 18,
    name: "Premium Skincare Kit",
    category: "Beauty",
    price: "1,499",
    originalPrice: "2,499",
    rating: 4.5,
    reviews: 1100,
    discount: "40%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
  },
  {
    id: 19,
    name: "Women's Perfume",
    category: "Beauty",
    price: "1,299",
    originalPrice: "1,999",
    rating: 4.6,
    reviews: 760,
    discount: "35%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600",
  },
  {
    id: 20,
    name: "Wireless Bluetooth Speaker",
    category: "Electronics",
    price: "1,999",
    originalPrice: "3,499",
    rating: 4.4,
    reviews: 1350,
    discount: "43%",
    isAvailable: false,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
  },
];

function Product() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(20000);
  const [selectedRating, setSelectedRating] = useState(0);
  const [availability, setAvailability] = useState("");

  const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(
        selectedCategories.filter((item) => item !== category),
      );
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleRatingChange = (rating) => {
    setSelectedRating(rating);
  };

  const handleAvailabilityChange = (value) => {
    setAvailability(value);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setMaxPrice(20000);
    setSelectedRating(0);
    setAvailability("");
  };

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    const priceMatch = Number(product.price.replace(",", "")) <= maxPrice;

    const ratingMatch = product.rating >= selectedRating;

    const availabilityMatch =
      availability === "" ||
      (availability === "inStock" && product.isAvailable) ||
      (availability === "outOfStock" && !product.isAvailable);

    return categoryMatch && priceMatch && ratingMatch && availabilityMatch;
  });

  return (
    <div>
      <main className="products-page">
        <section className="products-banner">
          <div className="banner-content">
            <h1>
              All <span>Products</span>
            </h1>
            <p> Explore our wide range of top quality products </p>
          </div>
        </section>

        <section className="products-content">
          <aside className="filter-sidebar">
            <div className="filter-title">
              <h3>FILTERS</h3>
              <button onClick={clearFilters}>Clear All</button>
            </div>

            <div className="filter-group">
              <h4>Categories</h4>
              <label>
                <input
                  type="checkbox"
                  checked={selectedCategories.includes("Electronics")}
                  onChange={() => handleCategoryChange("Electronics")}
                />
                Electronics
              </label>
              <label>
                {" "}
                <input
                  type="checkbox"
                  checked={selectedCategories.includes("Fashion")}
                  onChange={() => handleCategoryChange("Fashion")}
                />
                Fashion
              </label>
              <label>
                {" "}
                <input
                  type="checkbox"
                  checked={selectedCategories.includes("Home & Kitchen")}
                  onChange={() => handleCategoryChange("Home & Kitchen")}
                />{" "}
                Home & Kitchen
              </label>
              <label>
                {" "}
                <input
                  type="checkbox"
                  checked={selectedCategories === "Beauty"}
                  onChange={() => handleCategoryChange("Beauty")}
                />{" "}
                Beauty
              </label>
              <label>
                {" "}
                <input
                  type="checkbox"
                  checked={selectedCategories.includes("Sports")}
                  onChange={() => handleCategoryChange("Sports")}
                />{" "}
                Sports
              </label>
              <label>
                {" "}
                <input
                  type="checkbox"
                  checked={selectedCategories.includes("Books")}
                  onChange={() => handleCategoryChange("Books")}
                />{" "}
                Books{" "}
              </label>
            </div>

            <div className="filter-group">
              <h4>Price Range</h4>
              <input
                type="range"
                min="199"
                max="20000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
              <div className="price-range">
                <span>₹199</span>
                <span>₹{maxPrice}</span>
              </div>
            </div>

            <div className="filter-group">
              <h4>Ratings</h4>
              <label>
                {" "}
                <input
                  type="checkbox"
                  checked={selectedRating === 5}
                  onChange={() => handleRatingChange(5)}
                />{" "}
                ⭐⭐⭐⭐⭐ & above
              </label>

              <label>
                {" "}
                <input
                  type="checkbox"
                  checked={selectedRating === 4}
                  onChange={() => handleRatingChange(4)}
                />{" "}
                ⭐⭐⭐⭐☆ & above
              </label>

              <label>
                {" "}
                <input
                  type="checkbox"
                  checked={selectedRating === 3}
                  onChange={() => handleRatingChange(3)}
                />{" "}
                ⭐⭐⭐☆☆ & above
              </label>
            </div>

            <div className="filter-group">
              <h4>Availability</h4>
              <label>
                {" "}
                <input
                  type="checkbox"
                  checked={availability === "inStock"}
                  onChange={() => handleAvailabilityChange("inStock")}
                />{" "}
                In Stock
              </label>
              <label>
                {" "}
                <input
                  type="checkbox"
                  checked={availability === "outOfStock"}
                  onChange={() => handleAvailabilityChange("outOfStock")}
                />{" "}
                Out of Stock
              </label>
            </div>
          </aside>

          <div className="products-area">
            <div className="products-header">
              <p>
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            <div className="products-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div className="product-card" key={product.id}>
                    <div className="product-image">
                      {product.discount && (
                        <span className="discount-badge">
                          -{product.discount}
                        </span>
                      )}
                      <button className="wishlist-button">♡</button>
                      <img src={product.image} alt={product.name} />
                    </div>
                    <div className="product-info">
                      <small>{product.category}</small>
                      <h3>{product.name}</h3>
                      <div className="rating">
                        ⭐ {product.rating}
                        <span> ({product.reviews})</span>
                      </div>
                      <div className="product-price">
                        {" "}
                        ₹{product.price}
                        <del>₹{product.originalPrice}</del>
                      </div>
                      <button className="add-cart-button">
                        🛒 Add to Cart
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-products">
                  <h3>No Products Found !</h3>
                  <p>Try changing your filters.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Product;
