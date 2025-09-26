import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";

// Hard-coded pizza data with updated images
const pizzasData = [
  {
    _id: "1",
    name: "Margherita",
    category: "veg",
    description: "Classic delight with 100% real mozzarella cheese.",
    image:
      "https://au.ooni.com/cdn/shop/articles/20220211142645-margherita-9920.jpg?v=1737368217&width=1080",
    price: 350,
    discount: 10,
    rating: 4.5,
    deliveryTime: 30,
  },
  {
    _id: "2",
    name: "Pepperoni",
    category: "non-veg",
    description: "A classic with flavorful pepperoni slices.",
    image:
      "https://thepizzacalc.com/wp-content/uploads/2023/01/20221219_181417.jpg",
    price: 520,
    discount: 5,
    rating: 4.7,
    deliveryTime: 25,
  },
  {
    _id: "3",
    name: "Veggie Supreme",
    category: "veg",
    description: "Loaded with onion, capsicum, mushroom, and olives.",
    image:
      "https://i0.wp.com/www.thursdaynightpizza.com/wp-content/uploads/2022/06/veggie-pizza-side-view-out-of-oven.png?resize=720%2C480&is-pending-load=1#038;ssl=1",
    price: 450,
    discount: 15,
    rating: 4.3,
    deliveryTime: 35,
  },
  {
    _id: "4",
    name: "Chicken Supreme",
    category: "non-veg",
    description: "Grilled chicken, onion, capsicum, and jalapenos.",
    image:
      "https://png.pngtree.com/thumb_back/fw800/background/20220628/pngtree-bbq-chicken-supreme-pizza-thin-slim-horizontal-photo-image_32129860.jpg",
    price: 550,
    discount: 0,
    rating: 4.8,
    deliveryTime: 20,
  },
  {
    _id: "5",
    name: "Tandoori Paneer",
    category: "veg",
    description: "Spiced paneer, onion, and red paprika.",
    image: "https://i.ytimg.com/vi/XSBwIZtls84/maxresdefault.jpg",
    price: 480,
    discount: 12,
    rating: 4.6,
    deliveryTime: 40,
  },
  {
    _id: "6",
    name: "Chicken Fiesta",
    category: "non-veg",
    description: "Tangy chicken chunks with a spicy sauce base.",
    image:
      "https://theblondcook.com/wp-content/uploads/2021/03/pesto-chicken-pizza-6-1024x1024.jpg",
    price: 530,
    discount: 8,
    rating: 4.4,
    deliveryTime: 30,
  },
  {
    _id: "7",
    name: "Double Cheese",
    category: "veg",
    description: "Extra cheese for the ultimate cheesy experience.",
    image: "http://pizzahutmu.com/wp-content/uploads/2023/06/Double-Cheese.jpg",
    price: 400,
    discount: 10,
    rating: 4.2,
    deliveryTime: 25,
  },
  {
    _id: "8",
    name: "Meat Lovers",
    category: "non-veg",
    description: "Sausage, bacon, pepperoni, and ground beef.",
    image:
      "https://i.pinimg.com/originals/90/d1/5c/90d15c29376e506210a7907ef0b66bac.jpg",
    price: 600,
    discount: 15,
    rating: 4.9,
    deliveryTime: 35,
  },
  {
    _id: "9",
    name: "Farmhouse",
    category: "veg",
    description: "Fresh onion, capsicum, tomato, and corn.",
    image: "https://i.ytimg.com/vi/fHo1j3VF7VE/maxresdefault.jpg",
    price: 420,
    discount: 5,
    rating: 4.1,
    deliveryTime: 20,
  },
  {
    _id: "10",
    name: "BBQ Chicken",
    category: "non-veg",
    description: "Smoky BBQ chicken with a blend of cheese.",
    image:
      "https://lilluna.com/wp-content/uploads/2014/05/barbecue-chicken-pizza-resize-7.jpg",
    price: 540,
    discount: 10,
    rating: 4.7,
    deliveryTime: 30,
  },
  {
    _id: "11",
    name: "Paneer Makhani",
    category: "veg",
    description: "Creamy makhani sauce with soft paneer.",
    image: "https://nomadbaker.com/wp-content/uploads/2022/05/paneerMakhni.jpg",
    price: 470,
    discount: 0,
    rating: 4.5,
    deliveryTime: 40,
  },
  {
    _id: "12",
    name: "Veggie Feast",
    category: "veg",
    description: "A feast of five different veggies.",
    image:
      "https://images.getrecipekit.com/20241029094634-low-20carb-20veggie-20feast-20pizza-20recipe.jpg?width=650&quality=90&",
    price: 410,
    discount: 20,
    rating: 4.3,
    deliveryTime: 25,
  },
  {
    _id: "13",
    name: "Spicy Chicken",
    category: "non-veg",
    description: "Hot and spicy chicken with red onions.",
    image:
      "https://www.effortlessfoodie.com/wp-content/uploads/2023/01/spicy-chicken-pizza-8.jpg",
    price: 560,
    discount: 10,
    rating: 4.6,
    deliveryTime: 35,
  },
  {
    _id: "14",
    name: "Exotica",
    category: "veg",
    description: "Unique toppings of red paprika and olives.",
    image: "https://i.redd.it/j6gsdt9fq3371.jpg",
    price: 390,
    discount: 5,
    rating: 4.0,
    deliveryTime: 30,
  },
  {
    _id: "15",
    name: "Sausage Special",
    category: "non-veg",
    description: "Spicy sausage and mushroom with mozzarella.",
    image: "https://placehold.co/400x300/D8E6FF/57B2FF?text=Sausage+Special",
    price: 580,
    discount: 15,
    rating: 4.8,
    deliveryTime: 20,
  },
  {
    _id: "16",
    name: "Corn & Cheese",
    category: "veg",
    description: "Sweet corn and extra cheese for a simple treat.",
    image: "https://placehold.co/400x300/FFD8D8/FF5757?text=Corn+%26+Cheese",
    price: 380,
    discount: 10,
    rating: 4.2,
    deliveryTime: 25,
  },
  {
    _id: "17",
    name: "Prawn & Garlic",
    category: "non-veg",
    description: "Juicy prawns, garlic, and herbs on a cheesy base.",
    image: "https://placehold.co/400x300/F0D1C4/9E5F46?text=Prawn+%26+Garlic",
    price: 620,
    discount: 0,
    rating: 4.9,
    deliveryTime: 45,
  },
  {
    _id: "18",
    name: "Spinach & Feta",
    category: "veg",
    description: "Fresh spinach and crumbled feta cheese.",
    image: "https://placehold.co/400x300/D8FFD8/57FF57?text=Spinach+%26+Feta",
    price: 430,
    discount: 10,
    rating: 4.4,
    deliveryTime: 30,
  },
  {
    _id: "19",
    name: "Indian Tandoori",
    category: "non-veg",
    description: "Chicken tikka, red onion, and mint sauce.",
    image: "https://placehold.co/400x300/D8E6FF/57B2FF?text=Indian+Tandoori",
    price: 590,
    discount: 5,
    rating: 4.6,
    deliveryTime: 35,
  },
  {
    _id: "20",
    name: "Mushroom & Olive",
    category: "veg",
    description: "Classic combination of mushroom and black olives.",
    image: "https://placehold.co/400x300/D8FFD8/57FF57?text=Mushroom+%26+Olive",
    price: 370,
    discount: 10,
    rating: 4.1,
    deliveryTime: 20,
  },
];

// PizzaCard component
const PizzaCard = ({ pizza, onAddToCart }) => {
  const [size, setSize] = useState("regular");
  const [quantity, setQuantity] = useState(1);
  const oldPrice = pizza.price;
  const newPrice = pizza.price - (pizza.price * pizza.discount) / 100;

  const handleAddToCart = () => {
    onAddToCart({ ...pizza, size, quantity });
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
      <img
        src={pizza.image}
        alt={pizza.name}
        className="w-full h-48 object-cover object-center"
      />
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{pizza.name}</h3>
        <p className="text-gray-500 text-sm mb-4">{pizza.description}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-baseline">
            <span className="text-3xl font-bold text-red-500">₹{newPrice}</span>
            {pizza.discount > 0 && (
              <span className="text-sm text-gray-400 line-through ml-2">
                ₹{oldPrice}
              </span>
            )}
            {pizza.discount > 0 && (
              <span className="bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full ml-2">
                {pizza.discount}% OFF
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between text-gray-500 text-sm mb-4">
          <div className="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-yellow-500 mr-1"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="font-semibold text-gray-700">{pizza.rating}</span>
          </div>
          <div className="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-green-500 mr-1"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-semibold text-gray-700">
              {pizza.deliveryTime} min
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col">
            <label htmlFor="size" className="text-xs text-gray-500">
              Size
            </label>
            <select
              id="size"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="mt-1 px-3 py-1 text-sm rounded-md border border-gray-300 focus:ring-red-500 focus:border-red-500"
            >
              <option value="regular">Regular</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>
          <div className="flex flex-col">
            <label htmlFor="quantity" className="text-xs text-gray-500">
              Quantity
            </label>
            <input
              type="number"
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              min="1"
              className="mt-1 w-16 px-3 py-1 text-sm rounded-md border border-gray-300 focus:ring-red-500 focus:border-red-500"
            />
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          className="w-full bg-red-500 text-white font-bold py-3 rounded-xl transition-all hover:bg-red-600 shadow-md hover:shadow-lg"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

// Custom Toast Message Component
const ToastMessage = ({ message, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return createPortal(
    <div className="fixed bottom-6 right-6 z-50 p-4 bg-green-500 text-white rounded-lg shadow-xl animate-fade-in-up">
      {message}
    </div>,
    document.body
  );
};

// Main App Component
const App = () => {
  const [filteredPizzas, setFilteredPizzas] = useState(pizzasData);
  const [category, setCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [toast, setToast] = useState({ message: "", isVisible: false });

  useEffect(() => {
    let filtered = pizzasData;

    if (category !== "all") {
      filtered = filtered.filter((pizza) => pizza.category === category);
    }

    if (searchTerm) {
      filtered = filtered.filter((pizza) =>
        pizza.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredPizzas(filtered);
  }, [category, searchTerm]);

  const addToCart = (pizzaItem) => {
    setToast({
      message: `Added ${pizzaItem.quantity} ${pizzaItem.size} ${pizzaItem.name} to cart!`,
      isVisible: true,
    });
    console.log("Added to cart:", pizzaItem);
  };

  const handleToastClose = () => {
    setToast({ ...toast, isVisible: false });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 to-red-100 py-12 px-4 font-sans">
      <style>
        {`
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out forwards;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        `}
      </style>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 transform-gpu animate-fade-in-up">
          <h1 className="text-6xl font-bold text-gray-800 mb-4 tracking-tight">
            Our Pizza Menu
          </h1>
          <p className="text-xl text-gray-600">
            Choose from our delicious selection of pizzas!
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 transform-gpu animate-fade-in-up transition-all duration-300 delay-100">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="flex-1 w-full">
              <input
                type="text"
                placeholder="Search pizzas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Category Filter */}
            <div className="flex space-x-2">
              {["all", "veg", "non-veg"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all shadow-md ${
                    category === cat
                      ? "bg-red-500 text-white transform scale-105"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {cat === "all"
                    ? "All"
                    : cat === "veg"
                      ? "Vegetarian"
                      : "Non-Vegetarian"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pizza Grid */}
        {filteredPizzas.length === 0 ? (
          <div className="text-center py-12 transform-gpu animate-fade-in-up transition-all duration-300 delay-200">
            <div className="text-8xl mb-4">🔍</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              No pizzas found!
            </h2>
            <p className="text-gray-600">
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 transform-gpu animate-fade-in-up transition-all duration-300 delay-200">
            {filteredPizzas.map((pizza) => (
              <PizzaCard
                key={pizza._id}
                pizza={pizza}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        )}

        {/* Special Offer Banner */}
        <div className="mt-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl shadow-2xl p-8 text-center text-white transform-gpu animate-fade-in-up transition-all duration-300 delay-300">
          <h3 className="text-3xl font-bold mb-2">🎉 Special Offer! 🎉</h3>
          <p className="text-xl mb-4">
            Get 20% off on your first order! Use code: PIZZALOVER
          </p>
          <p className="text-lg">Free delivery on orders above ₹500!</p>
        </div>
      </div>
      <ToastMessage
        message={toast.message}
        isVisible={toast.isVisible}
        onClose={handleToastClose}
      />
    </div>
  );
};

export default App;
