import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import useAuth from "../hooks/useAuth";

const Login = () => {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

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

    setLoading(true);

    setError("");

    try {

      await login(

        formData.email,

        formData.password

      );

      navigate("/dashboard");

    } catch (err) {

      setError(

        err?.response?.data?.message ||

        "Invalid email or password"

      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">

        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">

          Expense Tracker

        </h2>

        {error && (

          <div className="bg-red-100 text-red-600 p-3 rounded mb-4">

            {error}

          </div>

        )}

        <form onSubmit={handleSubmit}>

          <div className="relative mb-4">

            <FaEnvelope className="absolute top-4 left-3 text-gray-400"/>

            <input

              type="email"

              name="email"

              value={formData.email}

              onChange={handleChange}

              placeholder="Email"

              className="w-full border rounded-lg pl-10 pr-3 py-3"

              required

            />

          </div>

          <div className="relative mb-6">

            <FaLock className="absolute top-4 left-3 text-gray-400"/>

            <input

              type={showPassword ? "text" : "password"}

              name="password"

              value={formData.password}

              onChange={handleChange}

              placeholder="Password"

              className="w-full border rounded-lg pl-10 pr-12 py-3"

              required

            />

            <button

              type="button"

              onClick={() => setShowPassword(!showPassword)}

              className="absolute right-3 top-3 text-gray-500"

            >

              {

                showPassword

                ?

                <FaEyeSlash/>

                :

                <FaEye/>

              }

            </button>

          </div>

          <button

            disabled={loading}

            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"

          >

            {

              loading

              ?

              "Logging in..."

              :

              "Login"

            }

          </button>

        </form>

      </div>

    </div>

  );

};

export default Login;