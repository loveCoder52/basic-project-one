import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import AddUser from "./components/AddUser.jsx";
import User from "./components/User.jsx";
import AddProduct from "./components/AddProduct.jsx";
import Product from "./components/Product.jsx";

function App() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([])
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    fetchAllUsers();
    fetchAllProducts();
  }, [refreshTrigger]);

  const fetchAllUsers = async () => {
    try {
      const response = await axios.get("/api/user/get-users");
      setUsers(response.data.users || []);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const fetchAllProducts = async () => {
    try {
      const response = await axios.get('/api/product/get-products')
      setProducts(response.data.product || [])
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const handleAdded = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <>
      <h1>All Users Management System</h1>

      <h2>{users.length} users in the database</h2>

      <div>
        <AddUser onUserAdded={handleAdded} existingUsers={users} />
        <User users={users} onUserUpdated={handleAdded} />
      </div>

      <h2>{products.length} products in the database</h2>

      <div>
        <AddProduct onProductAdded={handleAdded} existingProducts={products} />
        <Product products={products} onProductUpdated={handleAdded} />
      </div>

    </>
  );
}

export default App;