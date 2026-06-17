import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import VerifyOtp from "./pages/VerifyOtp";
import Dashboard from "./pages/Dashboard";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import AddFood from "./pages/AddFood";
import ManageFoods from "./pages/ManageFoods";

import OrderSuccess from "./pages/OrderSuccess";

import AdminOrders from "./pages/AdminOrders";

import QRScanner from "./pages/QRScanner";

import MyOrders from "./pages/MyOrders";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Register />} />

        <Route path="/login" element={<Login />} />

        <Route path="/verify" element={<VerifyOtp />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/admin-login" element={<AdminLogin />} />

        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        <Route path="/add-food" element={<AddFood />} />

        <Route path="/manage-foods" element={<ManageFoods />} />

        <Route path="/order-success" element={<OrderSuccess />} />

        <Route path="/admin-orders" element={<AdminOrders />} />

        <Route path="/qr-scanner" element={<QRScanner />} />
        
        <Route path="/my-orders" element={<MyOrders />} />
        
      </Routes>

    </BrowserRouter>

  );
}

export default App;