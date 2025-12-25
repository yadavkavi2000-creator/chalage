import React from "react";

const Singup = ({onSwitch}) => {
 
    const handleset = () =>{

    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-full max-w-md text-white">
        
        {/* Heading */}
        <h2 className="text-2xl font-semibold mb-1">Create account</h2>
        <p className="text-gray-400 mb-8">Sign up to get started</p>

        {/* Form */}
        <form className="space-y-6">
          
          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-transparent border-b border-gray-600 outline-none py-2 text-sm"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full bg-transparent border-b border-gray-600 outline-none py-2 text-sm"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full bg-transparent border-b border-gray-600 outline-none py-2 text-sm"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-transparent border-b border-gray-600 outline-none py-2 text-sm"
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-white text-black py-3 rounded-md font-medium mt-6"
          >
            Sign Up
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Already have an account?{" "}
          <span className="text-white cursor-pointer"
          onClick={onSwitch}>Sign in</span>
        </p>

      </div>
    </div>
  );
};

export default Singup;
