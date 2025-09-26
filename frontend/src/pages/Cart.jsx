import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // Sample cart data - in real app, this would come from context/state
  const [cartItems, setCartItems] = React.useState([
    {
      id: 1,
      name: 'Margherita',
      size: 'medium',
      quantity: 2,
      price: 399,
      image: '/images/margherita.jpg'
    },
    {
      id: 2,
      name: 'Pepperoni',
      size: 'large',
      quantity: 1,
      price: 699,
      image: '/images/pepperoni.jpg'
    }
  ]);

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const totalAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-2xl p-12"
          >
            <div className="text-8xl mb-6">🛒</div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Your cart is empty!</h2>
            <p className="text-xl text-gray-600 mb-8">Add some delicious pizzas to get started!</p>
            <Link to="/pizzas" className="btn-primary text-lg px-8 py-4">
              Explore Menu 🍕
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h1 
          className="text-5xl font-bold text-center mb-12 text-gray-800"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Your Shopping Cart 🛒
        </motion.h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-xl p-6 flex items-center"
                >
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg mr-6"
                  />
                  
                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-gray-800">{item.name}</h3>
                    <p className="text-gray-600">Size: {item.size.toUpperCase()}</p>
                    <p className="text-xl font-bold text-red-600">₹{item.price}</p>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold hover:bg-gray-300"
                      >
                        -
                      </button>
                      <span className="text-xl font-bold w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold hover:bg-gray-300"
                      >
                        +
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <motion.div 
            className="bg-white rounded-2xl shadow-xl p-8 h-fit sticky top-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-6">
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between">
                  <span>{item.name} ({item.size}) x {item.quantity}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
              
              <hr className="my-4" />
              
              <div className="flex justify-between text-2xl font-bold">
                <span>Total:</span>
                <span className="text-red-600">₹{totalAmount}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full btn-primary py-4 text-lg font-bold"
            >
              Proceed to Checkout 🚀
            </button>

            <Link to="/pizzas" className="block w-full btn-secondary text-center mt-4 py-3">
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Cart;