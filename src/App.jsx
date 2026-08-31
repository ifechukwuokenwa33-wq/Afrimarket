import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Marketplace from "./pages/Marketplace";
import ProductDetailPage from "./pages/ProductDetailPage";
import About from "./pages/About";
import WhatsNew from "./pages/WhatsNew";
import Contact from "./pages/Contact";
import AdminLayout from "./admin/pages/AdminLayout";
import ProtectedAdmin from "./admin/components/ProtectedAdmin";
import Dashboard from "./admin/pages/Dashboard";
import ManageProducts from "./admin/pages/ManageProducts";
import AddProductPage from "./admin/pages/AddProductPage";
import EditProductPage from "./admin/pages/EditProductPage";
import ManageUsers from "./admin/pages/ManageUsers";
import EditUserPage from "./admin/pages/EditUserPage";
import AddUserPage from "./admin/pages/AddUserPage";
import Docs from "./pages/Docs";
import SwaggerDocs from "./pages/Swagger";

function App() {
  return (
    <div className="App">
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/whats-new" element={<WhatsNew />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/swagger" element={<SwaggerDocs />} />
          <Route path="/admin" element={<ProtectedAdmin />}>
            <Route element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="manage-products" element={<ManageProducts />} />
              <Route path="manage-users" element={<ManageUsers />} />
              <Route path="add-product" element={<AddProductPage />} />
              <Route path="edit-product/:id" element={<EditProductPage />} />
              <Route path="edit-user/:id" element={<EditUserPage />} />
              <Route path="add-user" element={<AddUserPage />} />
            </Route>
          </Route>
          <Route path="*" element={
            <div className="page-state">
              <h1>Page not found</h1>
              <p>The page you are looking for does not exist.</p>
            </div>
          } />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
