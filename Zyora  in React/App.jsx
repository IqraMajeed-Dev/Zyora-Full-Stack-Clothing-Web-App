
// import React, { useEffect, useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import axios from "axios";
// import Home from "./pages/Home";
// import Products from "./pages/Products"; // Central component for viewing and adding products
// import AboutUs from "./pages/AboutUs";
// import Login from "./pages/Login";
// import ClientPage from "./pages/ClientPage";
// import ErrorScreen from "./pages/ErrorScreen";
// import Navbar from "./components/Navbar";
// import Footer from './components/Footer';

// import "./app.css";

// // Create an Axios instance for API calls
// const api = axios.create({
//   baseURL: "http://127.0.0.1:8000/api/",
// });

// // Add a request interceptor to attach the Authorization header
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("authToken"); // Retrieve token from localStorage
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// const App = () => {
//   const [products, setProducts] = useState([]);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // Static product data (fallback)
//   const staticProducts = [
//     { id: 1, image: "./src/components/swiss.jpg", name: "Design:MC11", price: 25 },
//     { id: 2, image: "./src/components/palassh.jpg", name: "Design:LM11", price: 44 },
//     { id: 3, image: "./src/components/shirt.jpg", name: "Design:FC11", price: 45 },
//     { id: 4, image: "./src/components/palash.jpg", name: "Design:NP11", price: 50 },
//     { id: 5, image: "./src/components/mughal.jpg", name: "Design:BE11", price: 55 },
//     { id: 6, image: "./src/components/image.jpg", name: "Design:FC11", price: 55 },
//   ];

//   // Fetching products from the API
//   const fetchProducts = async () => {
//     try {
//       const response = await api.get("products/");
//       console.log("Fetched products:", response.data);
//       setProducts(response.data);
//     } catch (err) {
//       console.error("Error fetching products:", err);
//       setProducts(staticProducts); // Fallback to static products if API request fails
//     }
//   };

//   // Adding a new product using axios.post
//   const addProduct = async (newProduct) => {
//     try {
//       const response = await api.post("products/", newProduct);
//       console.log("Product added successfully:", response.data);
//       setProducts((prevProducts) => [...prevProducts, response.data]); // Update state with new product
//       alert("Product added successfully!");
//     } catch (err) {
//       console.error("Error adding product:", err);
//       alert("Failed to add product. Please try again.");
//     }
//   };

//   // Handle user login
//   const handleLogin = async (credentials) => {
//     try {
//       const response = await api.post("auth/login/", credentials); // Adjust the endpoint as per your backend
//       localStorage.setItem("authToken", response.data.token); // Save token to localStorage
//       setIsLoggedIn(true); // Update login state
//       alert("Login successful!");
//     } catch (err) {
//       console.error("Login error:", err);
//       alert("Invalid credentials. Please try again.");
//     }
//   };

//   // Handle user logout
//   const handleLogout = () => {
//     localStorage.removeItem("authToken"); // Remove token
//     setIsLoggedIn(false); // Update login state
//     alert("Logged out successfully.");
//   };

//   // Using useEffect to fetch products on initial load
//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   return (
//     <Router>
//       <Navbar isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route
//           path="/products"
//           element={<Products products={products} addProduct={addProduct} />}
//         />
//         <Route path="/aboutus" element={<AboutUs />} />
//         <Route path="/login" element={<Login handleLogin={handleLogin} />} />
//         <Route path="/client/:id/:name" element={<ClientPage />} />
//         <Route path="*" element={<ErrorScreen />} />
//       </Routes>
//       <Footer />
//     </Router>
//   );
// };

// export default App;
// import React, { useEffect, useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Products from "./pages/Products";
// import AboutUs from "./pages/AboutUs";
// import Login from "./pages/Login";
// import ClientPage from "./pages/ClientPage";
// import ErrorScreen from "./pages/ErrorScreen";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// import "./app.css";

// const App = () => {
//   const [products, setProducts] = useState([]);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // Static product data
//   const staticProducts = [
//     { id: 1, image: "./src/components/swiss.jpg", name: "Design:MC11", price: 25 },
//     { id: 2, image: "./src/components/palassh.jpg", name: "Design:LM11", price: 44 },
//     { id: 3, image: "./src/components/shirt.jpg", name: "Design:FC11", price: 45 },
//     { id: 4, image: "./src/components/palash.jpg", name: "Design:NP11", price: 50 },
//     { id: 5, image: "./src/components/mughal.jpg", name: "Design:BE11", price: 55 },
//     { id: 6, image: "./src/components/image.jpg", name: "Design:FC11", price: 55 },
//   ];
  

//   useEffect(() => {
//     // Load static products on initial render
//     setProducts(staticProducts);
//   }, []);

//   // Dummy function to add product (adds locally only)
//   const addProduct = (newProduct) => {
//     const newId = products.length + 1;
//     const productWithId = { id: newId, ...newProduct };
//     setProducts((prevProducts) => [...prevProducts, productWithId]);
//     alert("Product added successfully!");
//   };

//   // Dummy login handler
//   const handleLogin = () => {
//     setIsLoggedIn(true);
//     alert("Login successful!");
//   };

//   // Dummy logout handler
//   const handleLogout = () => {
//     setIsLoggedIn(false);
//     alert("Logged out successfully.");
//   };

//   return (
//     <Router>
//       <Navbar isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route
//           path="/products"
//           element={<Products products={products} addProduct={addProduct} />}
//         />
//         <Route path="/aboutus" element={<AboutUs />} />
//         <Route path="/login" element={<Login handleLogin={handleLogin} />} />
//         <Route path="/client/:id/:name" element={<ClientPage />} />
//         <Route path="*" element={<ErrorScreen />} />
//       </Routes>
//       <Footer />
//     </Router>
//   );
// };

// export default App;
// import React, { useEffect, useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Home from "./pages/Home";
// import Products from "./pages/Products";
// import AboutUs from "./pages/AboutUs";
// import Login from "./pages/Login";
// import ClientPage from "./pages/ClientPage";
// import ErrorScreen from "./pages/ErrorScreen";

// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import images from "./components/images";

// import "./app.css";

// const App = () => {
//   const [products, setProducts] = useState([]);

//   const staticProducts = [
//     { id: 1, image: "/images/swiss.jpg", name: "Design:MC11", price: 25 },
//     { id: 2, image: "/images/palassh.jpg", name: "Design:LM11", price: 44 },
//     { id: 3, image: "/images/shirt.jpg", name: "Design:FC11", price: 45 },
//     { id: 4, image: "/images/palash.jpg", name: "Design:NP11", price: 50 },
//     { id: 5, image: "/images/mughal.jpg", name: "Design:BE11", price: 55 },
//     { id: 6, image: "/images/image.jpg", name: "Design:FC11", price: 55 },
//   ];

//   useEffect(() => {
//     setProducts(staticProducts);
//   }, []);

//   const addProduct = (newProduct) => {
//     const newId = products.length + 1;
//     setProducts((prev) => [...prev, { id: newId, ...newProduct }]);
//     alert("Product added successfully!");
//   };

//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const handleLogin = () => {
//     setIsLoggedIn(true);
//     alert("Login successful!");
//   };
//   const handleLogout = () => {
//     setIsLoggedIn(false);
//     alert("Logged out successfully.");
//   };

//   return (
//     <Router>
//       <Navbar isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route
//           path="/products"
//           element={<Products products={products} addProduct={addProduct} />}
//         />
//         <Route path="/aboutus" element={<AboutUs />} />
//         <Route path="/login" element={<Login handleLogin={handleLogin} />} />
//         <Route path="/client/:id/:name" element={<ClientPage />} />
//         <Route path="*" element={<ErrorScreen />} />
//       </Routes>
//       <Footer />
//     </Router>
//   );
// };

// export default App;
 import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import AboutUs from "./pages/AboutUs";
import Login from "./pages/Login";
import ClientPage from "./pages/ClientPage";
import ErrorScreen from "./pages/ErrorScreen";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import "./app.css";

const App = () => {
  const [products, setProducts] = useState([]);

  // Static products with image paths pointing to /public/images folder
  const staticProducts = [
    { id: 1, image: "/images/swiss.jpg", name: "Design:MC11", price: 25 },
    { id: 2, image: "/images/palassh.jpg", name: "Design:LM11", price: 44 },
    { id: 3, image: "/images/shirt.jpg", name: "Design:FC11", price: 45 },
    { id: 4, image: "/images/palash.jpg", name: "Design:NP11", price: 50 },
    { id: 5, image: "/images/mughal.jpg", name: "Design:BE11", price: 55 },
    { id: 6, image: "/images/image.jpg", name: "Design:FC11", price: 55 },
  ];

  useEffect(() => {
    setProducts(staticProducts);
  }, []);

  const addProduct = (newProduct) => {
    const newId = products.length + 1;
    setProducts((prev) => [...prev, { id: newId, ...newProduct }]);
    alert("Product added successfully!");
  };

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    alert("Login successful!");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    alert("Logged out successfully.");
  };

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/products"
          element={<Products products={products} addProduct={addProduct} />}
        />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/login" element={<Login handleLogin={handleLogin} />} />
        <Route path="/client/:id/:name" element={<ClientPage />} />
        <Route path="*" element={<ErrorScreen />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
