# XCom - Full Stack E-commerce Application

A modern, full-featured e-commerce platform built with React.js frontend and Node.js backend. This application provides a complete shopping experience with admin dashboard, user authentication, product management, shopping cart, and wishlist functionality.

## 🚀 Features

### Frontend (React.js)
- **Modern UI/UX**: Built with React 18, Tailwind CSS, and Radix UI components
- **Responsive Design**: Mobile-first approach with excellent mobile navigation
- **User Authentication**: Secure login/register with JWT tokens
- **Product Catalog**: Browse products with search, filter, and pagination
- **Shopping Cart**: Add/remove items, update quantities, checkout functionality
- **Wishlist**: Save favorite products for later
- **Admin Dashboard**: Complete product management system
- **Accessibility**: WCAG compliant with screen reader support
- **State Management**: Zustand for efficient global state management
- **Error Handling**: Comprehensive error boundaries and user feedback

### Backend (Node.js)
- **RESTful API**: Well-structured endpoints for all operations
- **Authentication**: JWT-based authentication system
- **Database**: MongoDB with Mongoose ODM
- **Security**: Password hashing, input validation, and sanitization
- **Role-based Access**: Admin and user role management
- **File Upload**: Product image handling
- **Error Handling**: Centralized error handling middleware

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and concurrent features
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible UI components
- **Zustand** - Lightweight state management
- **React Router** - Client-side routing
- **Lucide React** - Beautiful SVG icons
- **Sonner** - Toast notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt** - Password hashing
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
Ecom/
├── xcom-client/          # React frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── store/        # Zustand store
│   │   ├── utils/        # Utility functions
│   │   └── App.jsx       # Main app component
│   ├── public/           # Static assets
│   └── package.json      # Frontend dependencies
├── xcom-server/          # Node.js backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   ├── controllers/      # Route controllers
│   └── server.js         # Main server file
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/karanbaliyan28/Ecom.git
   cd Ecom
   ```

2. **Setup Backend**
   ```bash
   cd xcom-server
   npm install
   
   # Create .env file with your configuration
   cp .env.example .env
   # Edit .env with your MongoDB URI, JWT secret, etc.
   
   # Start the server
   npm run dev
   ```

3. **Setup Frontend**
   ```bash
   cd ../xcom-client
   npm install
   
   # Start the development server
   npm run dev
   ```

4. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

### Environment Variables

#### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/xcom
JWT_SECRET=your-jwt-secret-key
PORT=5000
NODE_ENV=development
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 📱 Usage

### User Features
1. **Registration/Login**: Create account or login with existing credentials
2. **Browse Products**: View product catalog with search and filters
3. **Shopping Cart**: Add products, update quantities, and checkout
4. **Wishlist**: Save favorite products for future purchase
5. **Profile Management**: Update user information

### Admin Features
1. **Dashboard**: Overview of products and system statistics
2. **Product Management**: Add, edit, delete, and manage product inventory
3. **User Management**: View and manage user accounts
4. **Order Management**: Track and manage customer orders

## 🎨 UI/UX Features

- **Dark Theme**: Modern dark theme throughout the application
- **Mobile Responsive**: Optimized for all device sizes
- **Accessibility**: Screen reader support and keyboard navigation
- **Loading States**: Smooth loading indicators and skeleton screens
- **Error Handling**: User-friendly error messages and fallbacks
- **Toast Notifications**: Real-time feedback for user actions

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- CORS protection
- Error handling without sensitive data exposure
- Role-based access control

## 🧪 Testing

```bash
# Run frontend tests
cd xcom-client
npm test

# Run backend tests
cd xcom-server
npm test
```

## 📦 Deployment

### Frontend (Vercel/Netlify)
```bash
cd xcom-client
npm run build
# Deploy the dist/ folder
```

### Backend (Heroku/Railway)
```bash
cd xcom-server
# Set environment variables in your hosting platform
# Deploy the server
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Karan Baliyan**
- GitHub: [@karanbaliyan28](https://github.com/karanbaliyan28)

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first approach
- Radix UI for accessible components
- All open-source contributors

## 📈 Future Enhancements

- [ ] Payment gateway integration
- [ ] Order tracking system
- [ ] Product reviews and ratings
- [ ] Email notifications
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] PWA capabilities
- [ ] Advanced search with filters
- [ ] Recommendation system
# Ecom
