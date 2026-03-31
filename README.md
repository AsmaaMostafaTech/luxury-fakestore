# 🛍️ Luxury FakeStore

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" alt="Bootstrap">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
</p>

A modern, responsive e-commerce platform built with React 18 and Vite, featuring a luxurious shopping experience with advanced functionality and elegant design.

## ✨ Features

### 🛒 **Shopping Experience**
- **Smart Shopping Cart**: Add, remove, and update product quantities with real-time calculations
- **Wishlist System**: Save favorite products for quick access later
- **Advanced Search**: Find products instantly with intelligent search functionality
- **Product Details**: Comprehensive product information with high-quality displays

### � **User Interface**
- **Dark/Light Mode**: Seamless theme switching for comfortable browsing
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, intuitive interface with smooth animations
- **Loading States**: Professional loading indicators for better user experience

### ⚡ **Performance**
- **Fast Build**: Optimized with Vite for rapid development and production builds
- **Code Splitting**: Efficient loading with React's built-in optimization
- **Context API**: Lightweight state management without Redux complexity

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | ^19.2.0 | Frontend Framework |
| **Vite** | ^7.2.4 | Build Tool & Dev Server |
| **React Router** | ^7.12.0 | Client-side Routing |
| **Bootstrap** | ^5.3.8 | UI Framework |
| **Axios** | ^1.13.2 | HTTP Client |
| **React Helmet** | ^6.1.0 | Head Management |
| **SweetAlert2** | ^11.26.17 | Alert Notifications |

## � Project Structure

```
luxury-fakestore/
├── 📁 public/                 # Static assets
│   └── 🖼️ vite.svg
├── 📁 src/
│   ├── 📁 components/         # React components
│   │   ├── 📄 About.jsx
│   │   ├── 🛒 Cart.jsx
│   │   ├── 📞 Contact.jsx
│   │   ├── 🦶 Footer.jsx
│   │   ├── ❤️ Likes.jsx
│   │   ├── ⏳ Loader.jsx
│   │   ├── 🧭 Navbar.jsx
│   │   ├── ❌ NotFound.jsx
│   │   ├── 📦 ProductCard.jsx
│   │   ├── 📋 ProductDetails.jsx
│   │   └── 📚 ProductList.jsx
│   ├── 📁 context/           # State management
│   │   ├── 🛒 CartContext.jsx
│   │   ├── ❤️ LikesContext.jsx
│   │   ├── 🔍 SearchContext.jsx
│   │   └── 🌙 ThemeContext.jsx
│   ├── 📄 App.jsx            # Main application component
│   ├── 📄 App.css            # Application styles
│   ├── 📄 index.css          # Global styles
│   └── 📄 main.jsx           # Application entry point
├── 📄 package.json           # Dependencies and scripts
├── 📄 vite.config.js         # Vite configuration
└── 📄 README.md              # Project documentation
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** 14.0 or higher
- **npm** or **yarn** package manager

### 📦 Installation

```bash
# Clone the repository
git clone https://github.com/AsmaaMostafaTech/luxury-fakestore.git

# Navigate to project directory
cd luxury-fakestore

# Install dependencies
npm install
```

### 🏃‍♂️ Running the Application

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint

# Deploy to GitHub Pages
npm run deploy
```

### 🌐 Deployment

The application is configured for easy deployment to GitHub Pages:

```bash
# Deploy to GitHub Pages
npm run deploy
```

## 🎯 Key Features in Detail

### 🛒 Shopping Cart Management
- Real-time price calculations
- Quantity adjustment controls
- Add/remove products with confirmation
- Persistent cart state

### ❤️ Wishlist System
- Save products for later consideration
- Quick access to favorite items
- Visual feedback for user actions

### 🔍 Search Functionality
- Live search results
- Product name and category filtering
- Search history tracking

### 🌙 Theme Switching
- Smooth transitions between themes
- User preference persistence
- Optimized color schemes for both modes

## 📱 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Supported |
| Firefox | 88+ | ✅ Supported |
| Safari | 14+ | ✅ Supported |
| Edge | 90+ | ✅ Supported |

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Asmaa Mostafa**
- GitHub: [@AsmaaMostafaTech](https://github.com/AsmaaMostafaTech)
- Project: [Luxury FakeStore](https://github.com/AsmaaMostafaTech/luxury-fakestore)

## 🙏 Acknowledgments

- [FakeStore API](https://fakestoreapi.com/) for providing product data
- React team for the amazing framework
- Vite team for the blazing fast build tool

---

<p align="center">
  <strong>⭐ Give this project a star if you find it helpful! ⭐</strong>
</p>
