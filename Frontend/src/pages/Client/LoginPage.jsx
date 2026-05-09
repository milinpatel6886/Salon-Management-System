// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { toast } from "react-toastify";
// import { Mail, Lock } from "lucide-react";
// import * as authService from "../../services/authservice";
// import { useAuth } from "../../context/AuthContext";
// import {login} from "../../services/authservice"
// function LoginPage() {
//   const navigate = useNavigate();
//   const { login } = useAuth();
//   const [loading, setLoading] = useState(false);
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();
//   //   setLoading(true);

//   //   try {

//   //     const payload = {
//   //       email: formData.email,
//   //       password: formData.password,
//   //     };
//   //     const response = await LOGIN(payload);

//   //     const data = response.data;
//   //           navigate("/home");

//   //     toast.success("Login successful!");
//   //   } catch (error) {
//   //     toast.error(error.response?.data?.message || "Login failed");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };


// const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     setLoading(true);

//     const payload = {
//       email: formData.email,
//       password: formData.password,
//     };

//     const res = await login(payload);

//     navigate("/home");

//     toast.success("Login successful!");

//     const data = res.data || res;

//     localStorage.setItem("salonToken", data.token);
//     localStorage.setItem("salonUser", JSON.stringify(data.user));
//   } catch (error) {
//     console.error("Login Error:", error);

//     toast.error(
//       error.response?.data?.message || "Login failed"
//     );
//   } finally {
//     setLoading(false);
//   }
// };

//   return (
//     <div className="min-h-screen bg-dark text-light flex items-center justify-center px-4 py-20">
//       <div className="max-w-md w-full">
//         <div className="text-center mb-12">
//           <h1 className="text-4xl font-serif font-bold mb-2">Welcome Back</h1>
//           <p className="text-gray-400">Sign in to your account</p>
//         </div>

//         <form
//           onSubmit={handleSubmit}
//           className="bg-dark border border-primary/20 rounded-lg p-8"
//         >
//           <div className="mb-6">
//             <label className="block text-sm font-semibold text-light mb-2">
//               Email Address
//             </label>
//             <div className="relative">
//               <Mail className="absolute left-3 top-3 text-primary" size={20} />
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="your@email.com"
//                 className="w-full pl-10 pr-4 py-3 bg-dark border border-primary/30 rounded text-light focus:border-primary outline-none"
//                 required
//               />
//             </div>
//           </div>

//           <div className="mb-8">
//             <label className="block text-sm font-semibold text-light mb-2">
//               Password
//             </label>
//             <div className="relative">
//               <Lock className="absolute left-3 top-3 text-primary" size={20} />
//               <input
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder="••••••••"
//                 className="w-full pl-10 pr-4 py-3 bg-dark border border-primary/30 rounded text-light focus:border-primary outline-none"
//                 required
//               />
//             </div>
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full px-6 py-3 bg-primary text-dark font-semibold rounded hover:bg-opacity-90 transition disabled:opacity-50 mb-4"
//           >
//             {loading ? "Signing In..." : "Sign In"}
//           </button>

//           <p className="text-center text-gray-400 text-sm border-t border-primary/20 pt-4">
//             Admin?{" "}
//             <Link
//               to="/admin/login"
//               className="text-primary hover:underline font-semibold"
//             >
//               Sign in here
//             </Link>
//           </p>
//         </form>

//         <p className="text-center text-gray-400 mt-6">
//           Don't have an account?{" "}
//           <Link
//             to="/register"
//             className="text-primary hover:underline font-semibold"
//           >
//             Create one
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }
// export default LoginPage;


import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Mail, Lock } from "lucide-react";

import { login as loginApi } from "../../services/authservice";
import { useAuth } from "../../context/AuthContext";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        email: formData.email,
        password: formData.password,
      };

      const res = await loginApi(payload);

      const data = res.data || res;

      // Save user and token in context + localStorage
      login(data.user, data.token);

      toast.success("Login successful!");

      navigate("/home");
    } catch (error) {
      console.error("Login Error:", error);

      toast.error(
        error.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-6">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium">
              Email
            </label>

            <div className="flex items-center border rounded-lg px-3">
              <Mail size={18} className="text-gray-400" />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-medium">
              Password
            </label>

            <div className="flex items-center border rounded-lg px-3">
              <Lock size={18} className="text-gray-400" />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center mt-5 text-sm">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-blue-500 hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;