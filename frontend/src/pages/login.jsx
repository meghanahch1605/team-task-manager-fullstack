import { useState } from "react";
import API from "../services/api";

function Login() {

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
            [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const response = await API.post(
        "users/login/",
        formData
      );

      localStorage.setItem(
        "token",
        response.data.access
      );
      window.location.reload();

    } catch (error) {

      alert("Invalid Username or Password");
    }

    setLoading(false);
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">

      <div className="w-full max-w-md bg-slate-900 rounded-3xl shadow-2xl p-8 border border-slate-800">

        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">
            Team Task Manager
          </h1>

          <p className="text-slate-400">
            Manage projects and tasks efficiently
          </p>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="mb-5">

            <label className="block text-slate-300 mb-2">
              Username
            </label>
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              onChange={handleChange}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-500"
              required
            />
        </div>
        <div className="mb-6">

            <label className="block text-slate-300 mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              onChange={handleChange}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-500"
              required
            />

          </div>
          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-600 transition-all duration-300 text-black font-bold py-3 rounded-xl"
          >
            {
              loading
                ? "Please wait..."
                : "Login"
            }
          </button>

        </form>

      </div>

    </div>
  );
}
export default Login;