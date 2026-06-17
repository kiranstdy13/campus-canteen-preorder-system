import {
  LayoutDashboard,
  ShoppingBag,
  ClipboardList,
  Users,
  LogOut,
  IndianRupee,
  QrCode,
  RefreshCw,
  PackageCheck,
} from "lucide-react";

import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  const menu = [
    {
      name: "Dashboard",
      path: "/admin-dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Manage Foods",
      path: "/manage-foods",
      icon: ShoppingBag,
    },
    {
      name: "Add Food",
      path: "/add-food",
      icon: PackageCheck,
    },
    {
      name: "Orders",
      path: "/admin-orders",
      icon: ClipboardList,
    },
    {
      name: "QR Scanner",
      path: "/qr-scanner",
      icon: QrCode,
    },
  ];

  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/stats");
      setStats(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(() => {
      fetchStats();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const logout = () => {
    localStorage.removeItem("admin");
    navigate("/admin-login");
  };

  return (
    <div className="min-h-screen flex bg-orange-50">
      {/* SIDEBAR */}
      <div className="hidden md:flex w-64 bg-orange-500 text-white flex-col justify-between p-6">
        <div>
          <h1 className="text-3xl font-bold mb-8">Admin Panel</h1>
          <div className="space-y-3">
            {menu.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link
                  key={index}
                  to={item.path}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                    location.pathname === item.path
                      ? "bg-white text-orange-500 font-bold shadow-lg"
                      : "hover:bg-orange-400"
                  }`}
                >
                  <Icon size={20} />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>

        <button
          onClick={logout}
          className="bg-white text-orange-500 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-100"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-6">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-500 mt-1">Real Time Statistics</p>
          </div>
          <button
            onClick={fetchStats}
            className="bg-orange-500 text-white px-5 py-3 rounded-xl flex items-center gap-2"
          >
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>

        {loading ? (
          <h1 className="text-center text-2xl">Loading...</h1>
        ) : (
          <>
            {/* STATS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card title="Total Orders" value={stats.totalOrders} icon={<ClipboardList />} />
              <Card title="Food Items" value={stats.totalFoods} icon={<ShoppingBag />} />
              <Card title="Users" value={stats.totalUsers} icon={<Users />} />
              <Card title="Revenue" value={`₹${stats.totalRevenue}`} icon={<IndianRupee />} />
            </div>

            {/* RECENT ORDERS */}
            <div className="mt-10 bg-white p-6 rounded-3xl shadow-lg">
              <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>
              {stats.recentOrders?.length > 0 ? (
                <div className="space-y-4">
                  {stats.recentOrders.map((order) => (
                    <div key={order._id} className="flex justify-between items-center border-b pb-3">
                      <div>
                        <h3 className="font-bold">{order.foodName}</h3>
                        <p className="text-gray-500">{order.userName}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-orange-500">₹{order.foodPrice}</p>
                        <span
                          className={`text-sm font-bold ${
                            order.status === "Completed"
                              ? "text-green-500"
                              : order.status === "Ready"
                              ? "text-blue-500"
                              : order.status === "Preparing"
                              ? "text-yellow-500"
                              : "text-orange-500"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No Orders Yet</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Card({ title, value, icon }) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl duration-300">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-gray-500">{title}</h3>
          <h1 className="text-3xl font-bold mt-2">{value || 0}</h1>
        </div>
        <div className="bg-orange-100 p-4 rounded-2xl text-orange-500">
          {icon}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;