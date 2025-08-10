# Spiral Records - Full Stack Vinyl Marketplace

A comprehensive full-stack web application for browsing and discovering vinyl records. Built with React frontend, Express.js backend, and SQLite database, featuring a complete RESTful API architecture.

## Project Overview

Spiral Records demonstrates modern full-stack development practices through a vinyl record marketplace. The application showcases seamless integration between frontend and backend systems, with dynamic data filtering, search functionality, and a responsive user interface.

**Key Achievement**: Complete end-to-end web application with RESTful API design, database integration, and modern React frontend - demonstrating proficiency across the entire web development stack.

## Technology Stack

### Frontend
- **React.js** - Component-based UI library
- **JavaScript ES6+** - Modern JavaScript features
- **CSS3** - Custom styling and responsive design
- **Fetch API** - HTTP client for backend communication

### Backend
- **Express.js** - Node.js web framework
- **SQLite** - Lightweight relational database
- **CORS** - Cross-origin resource sharing for development
- **RESTful API** - Standard web service architecture

### Architecture
- **Layered Backend Design** - Separated routes, controllers, and data access
- **Component-Based Frontend** - Modular React architecture
- **API-First Development** - Clean separation between client and server

## Project Structure

```
ECOMMERCE-APP/
├── client/                    # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/           # Images and static files
│   │   │   ├── spiral_logo.png
│   │   │   └── vinyl1-10.png # Product images
│   │   ├── components/       # Reusable UI components
│   │   │   ├── FilterSec.jsx      # Genre filtering
│   │   │   ├── Footer.jsx         # Site footer
│   │   │   ├── Header.jsx         # Site header
│   │   │   ├── ProductCard.jsx    # Individual product display
│   │   │   ├── Products.jsx       # Product listing container
│   │   │   └── TopBar.jsx         # Navigation bar
│   │   ├── pages/            # Application pages
│   │   │   ├── Homepage.jsx       # Main product catalog
│   │   │   └── ProductPage.jsx    # Individual product details
│   │   ├── App.jsx           # Root component
│   │   ├── index.css         # Global styles
│   │   └── main.jsx          # Application entry point
│   └── package.json
└── server/                    # Express.js Backend
    ├── controllers/
    │   └── productsController.js  # Business logic layer
    ├── db/
    │   ├── db.js                 # Database configuration
    │   └── database.db           # SQLite database file
    ├── routes/
    │   └── products.js           # API route definitions
    ├── logTables.js              # Database utilities
    ├── server.js                 # Application entry point
    └── package.json
```

## RESTful API Design

### Core Endpoints

**Get All Products**
```
GET /api/products
Query Parameters:
- genre: Filter by specific genre
- search: Partial text search across title, artist, genre
```

**Get Available Genres**
```
GET /api/products/genres
Returns: Array of all unique genres in database
```

### API Features
- **Dynamic Filtering** - Genre-based product filtering
- **Intelligent Search** - Partial matching across multiple fields
- **Query String Support** - Flexible parameter handling
- **JSON Responses** - Standard REST data format
- **CORS Enabled** - Cross-origin development support

## Database Schema

**Products Table:**
- `id` - Unique identifier
- `title` - Album/record title
- `artist` - Recording artist
- `genre` - Music genre
- `price` - Product price
- `image` - Product image URL

## Key Features

### Frontend Capabilities
- **Dynamic Product Display** - Renders all vinyl records from database
- **Genre Filtering** - Dropdown populated from live database genres
- **Real-time Search** - Partial matching across title, artist, and genre
- **Responsive Components** - Modular React component architecture
- **State Management** - React hooks (useState, useEffect)
- **Conditional Rendering** - Dynamic UI based on application state

### Backend Capabilities
- **RESTful Architecture** - Standard HTTP methods and status codes
- **Layered Design** - Separated concerns (routes, controllers, data)
- **Dynamic Queries** - Flexible SQL generation based on parameters
- **Error Handling** - Robust request/response processing
- **Cross-Origin Support** - CORS configuration for development

### Full-Stack Integration
- **API Communication** - Fetch-based frontend-backend integration
- **Real-time Data** - Live database queries without page refresh
- **Scalable Architecture** - Easy to extend with new features
- **Development-Ready** - Local development with hot reloading

## Development Setup

### Prerequisites
- Node.js (v14+)
- npm or yarn package manager

### Installation

**1. Clone Repository**
```bash
git clone [repository-url]
cd spiral-records
```

**2. Backend Setup**
```bash
cd server
npm install
npm start
# Server runs on http://localhost:3001
```

**3. Frontend Setup**
```bash
cd client
npm install
npm run dev
# Client runs on http://localhost:3000
```

**4. Database**
SQLite database is included and ready to use with sample vinyl records.

## API Usage Examples

### Get All Products
```javascript
fetch('http://localhost:3001/api/products')
  .then(response => response.json())
  .then(data => console.log(data));
```

### Filter by Genre
```javascript
fetch('http://localhost:3001/api/products?genre=Rock')
  .then(response => response.json())
  .then(data => console.log(data));
```

### Search Products
```javascript
fetch('http://localhost:3001/api/products?search=Beatles')
  .then(response => response.json())
  .then(data => console.log(data));
```

### Get Available Genres
```javascript
fetch('http://localhost:3001/api/products/genres')
  .then(response => response.json())
  .then(genres => console.log(genres));
```

## Technical Skills Demonstrated

### Full-Stack Development
- **Frontend Framework** - React.js component architecture
- **Backend Framework** - Express.js server development
- **Database Management** - SQLite integration and querying
- **API Design** - RESTful service architecture

### Modern Web Development
- **Responsive Design** - Mobile-friendly interface
- **State Management** - React hooks and component state
- **HTTP Communication** - Fetch API and CORS handling
- **Code Organization** - Modular, maintainable structure

### Software Engineering
- **Separation of Concerns** - Clean architecture patterns
- **Component Design** - Reusable UI components
- **Database Design** - Normalized schema structure
- **Development Workflow** - Local development environment

## Future Enhancements

### Planned Features
- **React Router Integration** - Multi-page navigation
- **Shopping Cart** - Add to cart and checkout functionality
- **User Authentication** - Account creation and login
- **Product Management** - Admin panel for inventory control
- **Payment Integration** - Stripe or PayPal checkout

### Technical Improvements
- **Pagination** - Handle large product catalogs
- **Caching** - Improved performance with data caching
- **Testing Suite** - Unit and integration tests
- **Deployment** - Production deployment configuration
- **Image Optimization** - Compressed product images

## Project Significance

This full-stack application demonstrates comprehensive web development capabilities including:

- **Modern JavaScript** - ES6+ features and React ecosystem
- **RESTful API Design** - Standard web service architecture
- **Database Integration** - SQL queries and data management
- **Frontend-Backend Communication** - Seamless data flow
- **Component Architecture** - Scalable React application structure

The project showcases the ability to build complete web applications from database to user interface, implementing industry-standard practices and modern development workflows.

## Contributing

Contributions welcome for new features, performance improvements, or additional functionality. Please ensure all changes maintain the current architecture patterns.

---

*A comprehensive full-stack web application showcasing modern React, Express.js, and SQLite integration with RESTful API design.*