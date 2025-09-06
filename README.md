# Book Review Platform

A full-stack web application where users can register, browse books, and add reviews. Built with Node.js (backend) and React (frontend).

## 🚀 Features

### Backend Features
- **Authentication System**: JWT-based authentication with bcrypt password hashing
- **Database Models**: User, Book, and Review models with MongoDB
- **API Endpoints**: Complete REST API for authentication, books, and reviews
- **Data Validation**: Input validation using express-validator
- **Error Handling**: Comprehensive error handling and responses

### Frontend Features
- **Authentication**: Register and login forms with form validation
- **Book Browsing**: Search and filter books by title/author
- **Book Details**: View book information and all reviews
- **Review System**: Add, edit, and delete reviews with star ratings
- **My Reviews**: Personal dashboard to manage user reviews
- **Responsive Design**: Mobile-first design with TailwindCSS
- **Real-time Updates**: Dynamic UI updates and notifications

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

## 📁 Project Structure

```
Book/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Book.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── books.js
│   │   └── reviews.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── seed.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── BookCard.jsx
│   │   │   ├── StarRating.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── BookDetails.jsx
│   │   │   └── MyReviews.jsx
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Book
   ```

2. **Set up the Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment Variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/bookreview
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

4. **Start MongoDB**
   - Local MongoDB: Start your MongoDB service
   - MongoDB Atlas: Use your connection string in `.env`

5. **Seed the Database (Optional)**
   ```bash
   node seed.js
   ```

6. **Start the Backend Server**
   ```bash
   npm run dev
   ```
   The backend will be running on `http://localhost:5000`

7. **Set up the Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

8. **Start the Frontend Development Server**
   ```bash
   npm run dev
   ```
   The frontend will be running on `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints

#### POST `/api/auth/register`
Register a new user
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### POST `/api/auth/login`
Login user
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### GET `/api/auth/me`
Get current user (requires authentication)

### Books Endpoints

#### GET `/api/books`
Get all books with optional search and pagination
- Query parameters: `search`, `page`, `limit`

#### GET `/api/books/:id`
Get book details with reviews

#### POST `/api/books`
Create a new book (for seeding data)

### Reviews Endpoints

#### POST `/api/reviews`
Add a review (requires authentication)
```json
{
  "bookId": "book_id_here",
  "rating": 5,
  "comment": "Great book!"
}
```

#### GET `/api/reviews/:bookId`
Get reviews for a specific book

#### GET `/api/reviews/user/my-reviews`
Get current user's reviews (requires authentication)

#### PUT `/api/reviews/:id`
Update a review (requires authentication)

#### DELETE `/api/reviews/:id`
Delete a review (requires authentication)

## 🎨 Frontend Pages

### Home Page (`/`)
- Displays all books in a responsive grid
- Search functionality to filter books
- Pagination for large book collections
- Book cards showing title, author, rating, and review count

### Authentication Pages
- **Login** (`/login`): User login form
- **Register** (`/register`): User registration form

### Book Details Page (`/book/:id`)
- Detailed book information
- All reviews for the book
- Form to add new reviews (authenticated users only)
- Star rating system

### My Reviews Page (`/my-reviews`)
- Personal dashboard for user reviews
- Edit and delete existing reviews
- Pagination for user's review history

## 🔐 Authentication Flow

1. User registers/logs in
2. JWT token is stored in localStorage
3. Token is automatically included in API requests
4. Protected routes redirect to login if not authenticated
5. Token expiration is handled gracefully

## 🎯 Key Features Implementation

### Star Rating System
- Interactive star rating component
- Visual feedback for ratings
- Consistent across all pages

### Search and Filtering
- Real-time search by title or author
- Pagination for large datasets
- Responsive search results

### Review Management
- One review per user per book
- Edit and delete functionality
- Real-time average rating updates

### Responsive Design
- Mobile-first approach
- TailwindCSS utility classes
- Consistent design system

## 🧪 Testing the Application

1. **Register a new account**
2. **Browse books** on the home page
3. **Search for specific books**
4. **View book details** and existing reviews
5. **Add a review** with rating and comment
6. **Edit or delete** your review from "My Reviews"
7. **Test responsive design** on different screen sizes

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or use a cloud MongoDB service
2. Configure environment variables for production
3. Deploy to platforms like Heroku, Railway, or DigitalOcean

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy to platforms like Vercel, Netlify, or GitHub Pages
3. Update API URLs for production environment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the ISC License.

## 🎉 Acknowledgments

- Built with modern web technologies
- Follows REST API best practices
- Implements secure authentication
- Responsive and user-friendly design

---

**Happy Reading and Reviewing! 📚✨**

