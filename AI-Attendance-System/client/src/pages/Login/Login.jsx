import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await api.post("/admin/login", {
      email,
      password,
    });

    localStorage.setItem("token", res.data.token);

    alert("Login Successful");

    navigate("/dashboard");
  } catch (err) {
    alert(err.response?.data?.message || "Login Failed");
  }
};

    console.log({
      email,
      password,
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-blue-700">
          AI Attendance System
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Admin Login
        </p>

        <form onSubmit={handleLogin} className="mt-8">

          <label className="font-semibold">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter Email"
            className="w-full border rounded-lg p-3 mt-2 mb-5 outline-none focus:border-blue-600"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <label className="font-semibold">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter Password"
            className="w-full border rounded-lg p-3 mt-2 outline-none focus:border-blue-600"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-blue-700 text-white rounded-lg p-3 mt-8 hover:bg-blue-800"
          >
            Login
          </button>

        </form>

      </div>
    </div>
  );


export default Login;