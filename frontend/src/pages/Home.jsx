import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const pizzasData = [
  {
    id: '1',
    name: 'Margherita',
    description: 'Classic delight with real mozzarella cheese.',
    image: 'https://www.thedailymeal.com/img/gallery/14-underated-cheeses-you-need-to-try-on-pizza/l-intro-1677441572.jpg',
    price: 350,
  },
  {
    id: '2',
    name: 'Pepperoni',
    description: 'A classic with flavorful pepperoni slices.',
    image: 'https://joyfoodsunshine.com/wp-content/uploads/2024/01/homemade-pepperoni-pizza-recipe-2.jpg',
    price: 520,
  },
  {
    id: '3',
    name: 'Veggie Supreme',
    description: 'Loaded with onion, capsicum, mushroom, and olives.',
    image: 'https://i0.wp.com/www.thursdaynightpizza.com/wp-content/uploads/2022/06/veggie-pizza-side-view-out-of-oven.png?resize=720%2C480&is-pending-load=1#038;ssl=1',
    price: 450,
  },
];

const testimonials = [
  {
    quote: "The taste of India in every bite! I never thought I'd find such a good fusion pizza. A must-try!",
    author: "Rakesh Verma",
    city: "Bhopal, India",
  },
  {
    quote: "Unbeatable quality and service. My order came so fast, and the pizza was amazing. Love it!",
    author: "Priya Sharma",
    city: "Delhi, India",
  },
  {
    quote: "Absolutely delicious! The toppings were generous and the flavor was spot on. My go-to pizza place in Pune.",
    author: "Vikram Singh",
    city: "Pune, India",
  },
  {
    quote: "A culinary journey! The Chicken Supreme was simply out of this world. I've found my new favorite.",
    author: "Anjali Kumari",
    city: "Jharkhand, India",
  },
  {
    quote: "Simply brilliant! The pizza was fresh and hot, exactly what I needed after a long day. I'll be back for sure.",
    author: "Sanjay Reddy",
    city: "Hyderabad, India",
  },
  {
    quote: "Pizza Palace has the best pizzas in town! The crust is perfect, and the ingredients are so fresh. Highly recommend!",
    author: "Jane Doe",
    city: "New York",
  },
  {
    quote: "Super fast delivery and the pizza arrived hot and delicious. My new go-to for a quick and tasty meal!",
    author: "John Smith",
    city: "Los Angeles",
  },
  {
    quote: "I'm a picky eater, but their vegetarian supreme won me over. So many flavors and a great deal!",
    author: "Emily White",
    city: "Chicago",
  },
  {
    quote: "Amazing flavors, just like I remember from back home. The crust was perfect, and it was a real treat!",
    author: "David Williams",
    city: "London, UK",
  },
];

const Home = () => {
  const features = [
    {
      icon: '🚀',
      title: 'Fast Delivery',
      description: 'Hot pizza delivered to your door in 30 minutes or less!'
    },
    {
      icon: '🍕',
      title: 'Fresh Ingredients',
      description: 'Made with the freshest ingredients and lots of love!'
    },
    {
      icon: '💰',
      title: 'Best Prices',
      description: 'Great quality at prices that will make you smile!'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <style>
        {`
          .font-pizza {
            font-family: 'Bungee Shade', cursive;
          }
          @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(10deg); }
            100% { transform: translateY(0px) rotate(0deg); }
          }
          .pizza-animation {
            animation: float 4s ease-in-out infinite;
          }
          .border-glow {
            border: 4px solid transparent;
            position: relative;
            background-clip: padding-box;
          }
          .border-glow::before {
            content: '';
            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;
            left: 0;
            z-index: -1;
            margin: -4px;
            border-radius: inherit;
            background: linear-gradient(135deg, #FF9933, #E53E3E);
          }
        `}
      </style>
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-orange-400 to-red-500 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <motion.div 
          className="text-center text-white z-10 px-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-wide">
            Pizza Palace
          </h1>
          <p className="text-2xl md:text-3xl mb-8 font-light">
            The cheesiest, freshest pizzas delivered to your door! 🍕
          </p>
          <div className="space-y-4 md:space-y-0 md:space-x-4">
            <Link to="/pizzas" className="inline-block bg-white text-red-500 font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-gray-200 transition-colors">
              Order Now!
            </Link>
            <Link to="/about" className="inline-block bg-transparent border-2 border-white text-white font-bold text-lg px-8 py-4 rounded-full hover:bg-white hover:text-red-500 transition-colors">
              Learn More
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2 
            className="text-5xl font-bold text-center mb-16 text-gray-800"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Why Choose Pizza Palace?
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="text-center p-8 rounded-3xl bg-gray-100 shadow-xl border-t-8 border-red-500 transform transition-transform duration-300 hover:scale-105"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- */}

      {/* Menu Preview Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2 
            className="text-5xl font-bold text-center mb-16 text-gray-800"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Our Most Popular Pizzas
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {pizzasData.map((pizza, index) => (
              <motion.div
                key={pizza.id}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-transform duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <img src={pizza.image} alt={pizza.name} className="w-full h-56 object-cover" />
                <div className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{pizza.name}</h3>
                  <p className="text-gray-600 mb-4">{pizza.description}</p>
                  <span className="text-3xl font-bold text-red-500">₹{pizza.price}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to="/pizzas" className="inline-block bg-red-500 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-red-600 transition-colors">
              View Full Menu
            </Link>
          </motion.div>
        </div>
      </section>

      {/* --- */}

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-r from-red-500 to-orange-400">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2 
            className="text-5xl font-bold text-center mb-16 text-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            What Our Customers Say
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-xl transform transition-transform duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <p className="text-gray-700 text-lg italic mb-4">"{testimonial.quote}"</p>
                <div className="text-right">
                  <p className="font-bold text-gray-800">- {testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.city}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- */}

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-8 text-gray-800"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Ready for a Pizza Party?
          </motion.h2>
          <motion.p 
            className="text-xl mb-8 text-gray-600"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Join thousands of happy customers and order your delicious pizza now!
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to="/pizzas" className="inline-block bg-red-500 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-red-600 transition-colors">
              Order Your Pizza Now!
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
