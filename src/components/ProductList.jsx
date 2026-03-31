import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
import ClipLoader from "react-spinners/ClipLoader";
import { Helmet } from "react-helmet";
import { SearchContext } from "../context/SearchContext";

export default function ProductsList() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  const { searchTerm } = useContext(SearchContext);

  // 🔹 Get all products
  const getProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        "https://fakestoreapi.com/products"
      );
      setProducts(response.data);
    } catch (error) {
      console.error("Error loading products", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Get categories
  const getCategories = async () => {
    try {
      const response = await axios.get(
        "https://fakestoreapi.com/products/categories"
      );
      setCategories(response.data);
    } catch (error) {
      console.error("Error loading categories", error);
    }
  };

  // 🔹 Get products by category
  const getProductsByCategory = async (category) => {
    try {
      setLoading(true);
      const response = await axios.get(
        `https://fakestoreapi.com/products/category/${category}`
      );
      setProducts(response.data);
    } catch (error) {
      console.error("Error loading category products", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Load data on mount
  useEffect(() => {
    getProducts();
    getCategories();
  }, []);

  // 🔹 Search filter
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {/* 🧠 Helmet */}
      <Helmet>
        <title>Products | Luxury Store</title>
        <meta
          name="description"
          content="Browse our luxury products with category filters and live search."
        />
      </Helmet>

      {/* 🎯 Category Filter */}
      <div className="category-filter mb-4">
        <button
          className={`filter-btn ${
            activeCategory === "all" ? "active" : ""
          }`}
          onClick={() => {
            setActiveCategory("all");
            getProducts();
          }}
        >
          All
        </button>

        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${
              activeCategory === cat ? "active" : ""
            }`}
            onClick={() => {
              setActiveCategory(cat);
              getProductsByCategory(cat);
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ⏳ Loader */}
      {loading ? (
        <div className="d-flex justify-content-center align-items-center vh-100">
          <ClipLoader color="#c9a227" size={65} />
        </div>
      ) : (
        <div className="row">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="text-center text-muted fs-5">
              No products found
            </p>
          )}
        </div>
      )}
    </>
  );
}
