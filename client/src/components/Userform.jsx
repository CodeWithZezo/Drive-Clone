import React, { useState } from 'react';

const Userform = () => {
  const [showCodeInput, setShowCodeInput] = useState(false);
  const [emailForVerification, setEmailForVerification] = useState('');
  const [code, setCode] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('http://localhost:3000/user/register-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      console.log('Step 1 response:', result);

      if (response.ok) {
        alert('📩 Verification code sent to your email.');
        setEmailForVerification(data.email);
        setShowCodeInput(true);
      } else {
        alert(result.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Server error');
    }
  };

  const verifyCode = async () => {
    try {
      const response = await fetch('http://localhost:3000/user/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailForVerification, code }),
      });

      const result = await response.json();

      if (response.ok) {
        alert('✅ Account created successfully!');
        setShowCodeInput(false);
      } else {
        alert(result.message || 'Invalid or expired code');
      }
    } catch (err) {
      console.error(err);
      alert('Server error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md space-y-6 transition-all">
        <h2 className="text-2xl font-bold text-white text-center">Register Account</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="username"
            required
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Username"
          />
          <input
            type="email"
            name="email"
            required
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Email"
          />
          <input
            type="password"
            name="password"
            required
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Password"
          />
          <button
            type="submit"
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 transition-colors text-white font-semibold rounded-lg"
          >
            Send Verification Code
          </button>
        </form>

        {showCodeInput && (
          <div className="mt-6 bg-gray-700 p-6 rounded-lg space-y-4">
            <h3 className="text-white font-semibold">Enter Verification Code</h3>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="6-digit code"
              className="w-full bg-gray-600 text-white px-4 py-2 rounded-md"
            />
            <button
              onClick={verifyCode}
              className="w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded-md"
            >
              Verify Code
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Userform;
