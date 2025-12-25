import React, { useState } from "react";

const Login = ({onSwitch}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  
  const handleLogin = (e) => {
    e.preventDefault();

    console.log({
      email,
      password,
      remember,
    });
     
    onSwitch();
    // Yahan API call hoti hai
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-black">
      <div className="w-[350px] text-white">
        <h1 className="text-3xl font-semibold mb-1">Welcome back</h1>
        <p className="text-gray-400 mb-8">Sign in to continue</p>

        <form onSubmit={handleLogin} className="space-y-6">
          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-transparent border-b border-gray-600 focus:outline-none py-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="w-full bg-transparent border-b border-gray-600 focus:outline-none py-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Remember + Forgot */}
          <div className="flex justify-between text-sm text-gray-400">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
              />
              Remember me
            </label>
            <span className="cursor-pointer hover:text-white">
              Forgot password?
            </span>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-white text-black py-3 rounded-md font-medium"
          >
            Sign In
          </button>
        </form>

        {/* Signup */}
        <p className="text-center text-gray-400 mt-6">
          Don’t have an account?{" "}
          <span className="text-white cursor-pointer"
          onClick={onSwitch}>Sign up</span>
        </p>
      </div>

  

    </div>
  
  );
};

export default Login;
