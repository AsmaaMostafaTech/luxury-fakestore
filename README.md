# 🛍️ E-Commerce App React

A modern e-commerce application built with **React** and **Vite**, providing a smooth and user-friendly shopping experience.

## ✨ Features

- 🛒 **Shopping Cart**: Add, remove products and manage quantities
- ❤️ **Wishlist**: Save favorite products for later
- 🔍 **Advanced Search**: Search products efficiently
- 🌙 **Dark Mode**: Easy toggle between light and dark themes
- 📱 **Responsive Design**: Interface works on all devices
- ⚡ **High Performance**: Fast build with Vite and React

## 🛠️ Technologies Used

- **React 18**: Frontend library
- **Vite**: Fast build tool
- **Context API**: Global state management
- **CSS Modules**: Modular styling
- **ESLint**: Code quality checking

## 📂 Project Structure

```
src/
├── components/      # React components
│   ├── Navbar.jsx
│   ├── ProductList.jsx
│   ├── ProductCard.jsx
│   ├── Cart.jsx
│   ├── Likes.jsx
│   ├── Footer.jsx
│   └── ...
├── context/        # State management
│   ├── CartContext.jsx
│   ├── LikesContext.jsx
│   ├── SearchContext.jsx
│   └── ThemeContext.jsx
├── App.jsx
└── index.css
```

## 🚀 Quick Start

### Requirements
- Node.js (14.0 or later)
- npm or yarn

### Installation

```bash
# Clone the project
git clone https://github.com/AsmaaMostafaTech/luxury-fakestore.git

# Navigate to project
cd luxury-fakestore

# Install dependencies
npm install
```

### Running

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Preview build
npm run preview
```

## 📝 Developer Notes

- Using **Context API** for state management instead of Redux
- All components use **React Hooks**
- Performance optimized with **Vite**

## 📄 License

This project is licensed under MIT License
