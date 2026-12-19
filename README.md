NewsExplorer Back-End

The back-end REST API for the NewsExplorer application. Built with Node.js, Express, and MongoDB, this service handles user registration, JWT-based authentication, request validation, centralized error handling, and saving or deleting news articles for authenticated users.

Live Deployment & Links

• Live Back-End API: http://35.211.22.29
• Back-End Repository: https://github.com/seamus2855/news-explorer-backend
• Front-End Repository: https://github.com/seamus2855/newsexplorer-final-project

Technologies & Infrastructure

• Runtime & Framework: Node.js, Express.js
• Database: MongoDB, Mongoose ODM
• Security & Authentication: JSON Web Tokens (jsonwebtoken), bcryptjs, helmet, cors, express-rate-limit
• Validation & Logging: celebrate / Joi, validator, winston / express-winston
• Production Server: Google Cloud Compute Engine (Ubuntu 24.04), PM2 Process Manager, Nginx Reverse Proxy

API Endpoints

Public Routes

• POST /signup — Creates a new user (email, password, name)
• POST /signin — Authenticates an existing user (email, password) and returns a JWT

Protected Routes (Require Authorization: Bearer <token> Header)

• GET /users/me — Returns the currently authenticated user's profile
• GET /articles — Returns all news articles saved by the current user
• POST /articles — Saves a new article (keyword, title, text, date, source, link, image)
• DELETE /articles/:articleId — Deletes a saved article by ID (restricted to the article's owner)

Running the Project Locally

1. Clone the repository:bash
   git clone https://github.com/seamus2855/news-explorer-backend.git
   cd news-explorer-backend
   Use code with caution.
2. Install dependencies:bash
   npm install
   Use code with caution.
3. Create a .env file in the project root:env
   NODE_ENV=development
   PORT=3001
   MONGODB_URI=mongodb://127.0.0.1:27017/newsexplorer
   JWT_SECRET=your-secret-key
   Use code with caution.
4. Start MongoDB locally, then run the server:bash

# Production mode

npm run start

# Development mode with hot-reload

npm run dev
Use code with caution.
