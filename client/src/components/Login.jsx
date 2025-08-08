import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'; // ✅ Correct

const Login = () => {
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('http://localhost:3000/user/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                }, 
                body: JSON.stringify(data),
                credentials: 'include', // ✅ This allows cookie to be sent and received
            });

            const result = await response.json();

            if (!response.ok) {
                console.error('Login failed:', result.message || result.error);
                alert(result.message || 'Login failed');
                return;
            }

            // ✅ Success: Cookie is now set automatically by browser
            // console.log('Login successful:', result);
            // alert('Login successful');
            if(result.message==='logged-in'){
                console.log('hey')
                 navigate('/home');
            }
        } catch (error) {
            console.error('Network or server error:', error);
            alert('Something went wrong. Please try again later.');
        }
    };




    return (
        <div className="flex w-full h-screen justify-center items-center bg-gray-900 p-4">
            <div className="relative w-full max-w-md">
                {/* Glowing border effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-200"></div>

                <form onSubmit={(e) => {
                    handleSubmit(e)
                }} className="relative flex flex-col gap-6 p-8 bg-gray-800 rounded-lg shadow-2xl border border-gray-700/50">
                    {/* Header */}
                    <div className="text-center mb-6">
                        <div className="flex justify-center items-center mb-4">
                            <div className="w-3 h-3 bg-cyan-400 rounded-full mr-2 animate-pulse"></div>
                            <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                ACCESS PORTAL
                            </h2>
                        </div>
                        <p className="text-gray-400">Enter your credentials to continue</p>
                    </div>

                    {/* Email Input */}
                    <div className="relative">
                        <input
                            type="string"
                            name="username"
                            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-gray-200 placeholder-gray-500 transition-all"
                            placeholder="Enter Your username"
                            required
                        />
                        <span className="absolute left-4 -top-2 px-1 text-xs bg-gray-800 text-cyan-400 transition-all">
                            username
                        </span>
                    </div>

                    {/* Password Input */}
                    <div className="relative">
                        <input
                            type="password"
                            name="password"
                            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-gray-200 placeholder-gray-500 transition-all"
                            placeholder="Enter Your Password"
                            required
                        />
                        <span className="absolute left-4 -top-2 px-1 text-xs bg-gray-800 text-cyan-400 transition-all">
                            Password
                        </span>
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div className="flex justify-between items-center text-sm">
                        <label className="flex items-center text-gray-400">
                            <input type="checkbox" className="form-checkbox h-4 w-4 border-gray-600 rounded bg-gray-700 text-cyan-500 focus:ring-cyan-500" />
                            <span className="ml-2">Remember me</span>
                        </label>
                        <a href="#" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                            Forgot password?
                        </a>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="mt-4 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-medium text-white hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30"
                    >
                        <span className="flex items-center justify-center">
                            <span>Login</span>
                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                            </svg>
                        </span>
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Login
