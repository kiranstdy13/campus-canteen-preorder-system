import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";


function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      alert("Login Successful");

      localStorage.setItem("token", res.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      navigate("/dashboard");

    } catch (error) {

      alert(error.response.data.message);

    }
  };

  return (

    <div className="min-h-screen bg-orange-100 flex items-center justify-center">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-[350px]"
      >

        <h1 className="text-3xl font-bold text-center mb-6 text-orange-500">
          Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={handleChange}
          required
        />

        <button
          className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600"
        >
          Login
        </button>

        <div className="mt-6 text-center">

        <p className="text-gray-500 mb-3">
          Admin Access
        </p>

        <Link
          to="/admin-login"
          className="inline-block bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold duration-300"
        >
          Login as Admin
        </Link>

      </div>

      </form>

    </div>

  );
}

export default Login;