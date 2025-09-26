import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PizzaCard = ({ pizza, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState('medium');
  const [quantity, setQuantity] = useState(1);

  const price = pizza.prices[selectedSize];
  const totalPrice = price * quantity;

  const handleAddToCart = () => {
    onAddToCart({
      pizzaId: pizza._id,
      name: pizza.name,
      size: selectedSize,
      quantity,
      price: price,
      image: pizza.image
    });
    
    // Reset form
    setQuantity(1);
    setSelectedSize('medium');
  };

  return (
    <motion.div 
      className="pizza-card p-6 m-4 max-w-sm"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="text-center">
        <div className="w-32 h-32 mx-auto mb-4 pizza-animation">
          <img 
            src={pizza.image || '/api/placeholder/128/128'} 
            alt={pizza.name}
            className="w-full h-full object-cover rounded-full border-4 border-yellow-400"
          />
        </div>
        
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{pizza.name}</h3>
        <p className="text-gray-600 mb-4">{pizza.description}</p>
        
        <div className="mb-4">
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${
            pizza.category === 'veg' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {pizza.category.toUpperCase()}
          </span>
        </div>

        {/* Size Selection */}
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">Size:</label>
          <div className="flex justify-center space-x-2">
            {Object.entries(pizza.prices).map(([size, price]) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 rounded-full font-bold transition-all ${
                  selectedSize === size 
                    ? 'bg-red-500 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {size.charAt(0).toUpperCase() + size.slice(1)} - ₹{price}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity Selection */}
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">Quantity:</label>
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold hover:bg-gray-300"
            >
              -
            </button>
            <span className="text-xl font-bold">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold hover:bg-gray-300"
            >
              +
            </button>
          </div>
        </div>

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-red-600">₹{totalPrice}</span>
          <button 
            onClick={handleAddToCart}
            className="btn-primary"
          >
            Add to Cart 🛒
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default PizzaCard;