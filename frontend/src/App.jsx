import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";
import VendorLayout from "./layouts/VendorLayout";

import ProtectedRoute from "./routes/ProtectedRoute";
import RoleBasedRoute from "./routes/RoleBasedRoute";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Profile from "./pages/Profile";
import MyOrders from "./pages/MyOrders";
import OrderDetails from "./pages/OrderDetails";
import NotFound from "./pages/NotFound";

import AdminDashboard from "./pages/admin/AdminDashboard";
import UserList from "./pages/admin/UserList";
import BrandList from "./pages/admin/BrandList";
import AddBrand from "./pages/admin/AddBrand";
import CategoryList from "./pages/admin/CategoryList";
import AddCategory from "./pages/admin/AddCategory";
import AdminProductList from "./pages/admin/ProductList";
import AdminAddProduct from "./pages/admin/AddProduct";
import OrderList from "./pages/admin/OrderList";
import ReviewManagement from "./pages/admin/ReviewManagement";
import SalesReport from "./pages/admin/SalesReport";

import VendorDashboard from "./pages/vendor/VendorDashboard";
import VendorProducts from "./pages/vendor/VendorProducts";
import VendorAddProduct from "./pages/vendor/AddProduct";
import EditProduct from "./pages/vendor/EditProduct";
import VendorOrders from "./pages/vendor/VendorOrders";

import { getUserInfoApi } from "./api/authApi";
// import { getCartApi } from "./api/cartApi";
import { updateUser } from "./redux/authSlice";
// import { setCart } from "./redux/cartSlice";

import useLoadCartOnAuth from "./hooks/useLoadCartOnAuth";

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  // Re-sync user info and cart on load / auth change
  useEffect(() => {
    if (isAuthenticated) {
      getUserInfoApi()
        .then((res) => dispatch(updateUser(res.data.data)))
        .catch(() => {});
    }
  }, [isAuthenticated, dispatch]);

  // useEffect(() => {
  //   if (isAuthenticated && user?.role === "customer") {
  //     getCartApi()
  //       .then((res) => dispatch(setCart(res.data.data)))
  //       .catch(() => {});
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [isAuthenticated, user?.role]);

   useLoadCartOnAuth();

  return (
    <>
      <ToastContainer position="top-right" autoClose={2500} />
      <Routes>
        {/* Public / customer-facing routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Protected routes (any logged-in user) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/order-details/:id" element={<OrderDetails />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin routes */}
        <Route element={<RoleBasedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<UserList />} />
            <Route path="brands" element={<BrandList />} />
            <Route path="brands/add" element={<AddBrand />} />
            <Route path="categories" element={<CategoryList />} />
            <Route path="categories/add" element={<AddCategory />} />
            <Route path="products" element={<AdminProductList />} />
            <Route path="products/add" element={<AdminAddProduct />} />
            <Route path="orders" element={<OrderList />} />
            <Route path="reviews" element={<ReviewManagement />} />
            <Route path="sales-report" element={<SalesReport />} />
          </Route>
        </Route>

        {/* Vendor routes */}
        <Route element={<RoleBasedRoute allowedRoles={["vendor"]} />}>
          <Route path="/vendor" element={<VendorLayout />}>
            <Route path="dashboard" element={<VendorDashboard />} />
            <Route path="products" element={<VendorProducts />} />
            <Route path="products/add" element={<VendorAddProduct />} />
            <Route path="products/edit/:id" element={<EditProduct />} />
            <Route path="orders" element={<VendorOrders />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
