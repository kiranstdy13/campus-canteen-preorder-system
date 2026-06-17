import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    // Admin Credentials
    const adminEmail = "admin@gmail.com";
    const adminPassword = "admin123";

    if (
      formData.email === adminEmail &&
      formData.password === adminPassword
    ) {

      localStorage.setItem("admin", true);

      navigate("/admin-dashboard");

    } else {
      alert("Invalid Admin Credentials");
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-3xl shadow-xl w-[370px]"
      >

        <div className="flex justify-center mb-5">

          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="admin"
            className="w-20 h-20"
          />

        </div>

        <h1 className="text-3xl font-bold text-center text-orange-500 mb-6">
          Admin Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Admin Email"
          className="w-full border p-3 rounded-xl mb-4"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border p-3 rounded-xl mb-5"
          onChange={handleChange}
          required
        />

        <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold duration-300">
          Login
        </button>

        <div className="mt-5 text-center text-gray-500 text-sm">
          Demo Admin Credentials:
          <br />
          admin@gmail.com / admin123
        </div>

      </form>

    </div>
  );
}

export default AdminLogin;