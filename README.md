🍕 Pizza Delivery Application

A Full-Stack Pizza Ordering Web App where users can customize pizzas, add them to cart, checkout with a fake payment gateway, and track orders in real time. Admins can manage orders, inventory, and analytics.

🛠️ Features
👤 User Features

Register & Login with JWT authentication

Browse pizzas & customize ingredients

Add items to cart and checkout

Fake payment simulation (testing only)

Track order status in real time

View order history

🛡️ Admin Features

Dashboard with order & sales overview

Manage pizzas & ingredients (CRUD)

Track and update order statuses

Inventory alerts

💳 Payment Gateway

Current: Fake payment flow (mock implementation)

Purpose: Testing & demo (no real transactions)

Future: Ready for integration with Razorpay / Stripe / PayPal

⚙️ Tech Stack

Frontend: React.js (Vite), Tailwind CSS, React Router, Axios

Backend: Node.js, Express.js, MongoDB (Mongoose)

Auth & Security: JWT, bcrypt, middleware protection

State Management: React Context API

📸 Demo Screenshots
![Screenshot of the Demo](public/demo.png)
![Screenshot of the Demo](public/demo1.png)
![Screenshot of the Demo](public/demo2.png)
![Screenshot of the Demo](public/demo3.png)

🛠️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/your-username/pizza-delivery-app.git
cd pizza-delivery-app

2️⃣ Setup Backend
cd backend
npm install
npm run dev

3️⃣ Setup Frontend
cd frontend
npm install
npm run dev

4️⃣ Environment Variables

Create a .env file in backend/ with:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000

🔮 Future Enhancements

Real payment gateway integration

WebSockets for instant order updates

Progressive Web App (PWA) support

Analytics & business intelligence
