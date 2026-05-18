import { useState } from "react";

import API from "../api/axios";

import { useNavigate, Link }
from "react-router-dom";

import toast, {
  Toaster
} from "react-hot-toast";

const LoginPage = () => {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      email: "",
      password: ""
    });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      const { data } =
        await API.post(
          "/auth/login",
          formData
        );

      localStorage.setItem(
        "userInfo",
        JSON.stringify(data)
      );

      toast.success("Login Success");

      navigate("/dashboard");

    } catch (error: any) {

      toast.error(
        error.response?.data?.message
        || "Login Failed"
      );
    }
  };

  return (

    <div className="min-h-screen flex justify-center items-center">

      <Toaster />

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-[350px]"
      >

        <h1 className="text-2xl font-bold mb-6 text-center">
          Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border p-3 mb-4 rounded"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border p-3 mb-4 rounded"
          onChange={handleChange}
        />

        <button
          className="w-full bg-black text-white p-3 rounded"
        >
          Login
        </button>

        <p className="mt-4 text-center">

          No account?

          <Link
            to="/register"
            className="text-blue-500"
          >
            {" "}Register
          </Link>

        </p>

      </form>

    </div>
  );
};

export default LoginPage;