🏠 Rental Items Management System
A full-stack web application for managing rental items built with the MERN stack (MongoDB, Express.js, React, Node.js).
✨ Features

View Items: Browse all available rental items with details (name, description, price per day, category)
Add Items: Create new rental items through an intuitive form
Filter & Search:

Search by item name or description
Filter by category (Electronics, Tools, Sports, Vehicles, Other)
Filter by price range (min/max)


Responsive Design: Works seamlessly on desktop and mobile devices
Real-time Updates: Items are updated instantly after adding new ones

🛠️ Technologies Used
Frontend

React (v18+) - UI library
Tailwind CSS - Styling
Lucide React - Icons
Fetch API - HTTP requests

Backend

Node.js - Runtime environment
Express.js - Web framework
Mongoose - MongoDB object modeling
CORS - Cross-origin resource sharing
dotenv - Environment variable management

Database

MongoDB - NoSQL database (local or MongoDB Atlas)

📋 Prerequisites
Before running this application, make sure you have the following installed:

Node.js (v14 or higher) - Download
MongoDB (v4.4 or higher) - Download

OR use MongoDB Atlas (free cloud database)


npm or yarn package manager

🚀 Getting Started
1. Clone the Repository
bashgit clone <repository-url>
cd rental-items-app
2. Backend Setup
bash# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file and add your MongoDB connection string
# For local MongoDB: MONGODB_URI=mongodb://localhost:27017/rental-app
# For MongoDB Atlas: MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/rental-app

# Seed the database with sample data (optional)
npm run seed

# Start the backend server
npm run dev
The backend server will run on http://localhost:5000
3. Frontend Setup
Open a new terminal window:
bash# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start