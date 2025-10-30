import React, { useState } from "react";


const Products = () => {
  const products = [
    { image: './src/components/swiss.jpg', name: 'Design:MC11', price: 25 },
    { image: './src/components/palassh.jpg', name: 'Design:LM11', price: 44 },
    { image: './src/components/shirt.jpg', name: 'Design:FC11', price: 45 },
    { image: './src/components/palash.jpg', name: 'Design:NP11', price: 50 },
    { image: './src/components/mughal.jpg', name: 'Design:BE11', price: 55 },
    { image: './src/components/image.jpg', name: 'Design:FC11', price: 55 },
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="products">
      <h1>Our Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => setSelectedProduct(product)}
          >
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
      {selectedProduct && (
        <div className="product-details">
          <h2>{selectedProduct.name}</h2>
          <img src={selectedProduct.image} alt={selectedProduct.name} />
          <p>Price: ${selectedProduct.price}</p>
        </div>
      )}
    </div>
  );
};

export default Products;
