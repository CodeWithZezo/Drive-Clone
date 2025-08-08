import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [files, setFiles] = useState([]);
  const [uploaded, setUploaded] = useState([]);
  const [openUploadForm, setOpenUploadForm] = useState(false);
  const [showToast, setShowToast] = useState(false);


  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("http://localhost:3000/profile", {
          method: "GET",
          credentials: "include",
        });

        if (res.status === 401) {
          navigate("/");
        }

        const data = await res.json();
        setUsername(data.user.username);
      } catch (err) {
        alert("Not authorized");
        navigate("/");
      }
    };
    fetchProfile();






    const fetchFiles = async () => {
    try {
      const res = await fetch("http://localhost:3000/my-files", {
        method: "GET",
        credentials: "include", // 🧠 so cookies (auth) are sent
      });

      if (res.status === 401) {
        navigate("/");
        return;
      }

      const data = await res.json();
      console.log("User files:", data.files);
      setUploaded(data.files); // use setUploaded to show them
    } catch (err) {
      console.error("Failed to fetch files", err);
    }
  };

  fetchFiles();



  }, []);

  const handleChange = (e) => {
    setFiles([...e.target.files]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("myFiles", file);
    });

    const res = await fetch("http://localhost:3000/upload", {
      method: "POST",
      body: formData,
      credentials: "include",
    });

    const data = await res.json();
    setUploaded(data.files);
    setFiles([]);
    setOpenUploadForm(false);


    // Show toast
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  const toggleUploadForm = () => {
    setOpenUploadForm((prev) => !prev);
  };

  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f0f] via-black to-[#0a0a0a] text-white font-sans">
      {/* Navbar */}
     <nav className="flex items-center justify-between px-6 py-4 bg-[#0d0d0d] shadow-md border-b border-gray-800">
  {/* Left: Logo */}
    
  <div className="flex items-center gap-4">
    <h1 className="text-2xl font-bold text-blue-500 tracking-wide">Drive Clone</h1>
    
    {/* Search Bar */}
    <div className="hidden sm:flex items-center bg-gray-800 px-3 py-1 rounded-xl text-gray-300">
      <input
        type="text"
        placeholder="Search files..."
        className="bg-transparent outline-none text-sm w-40 placeholder-gray-400"
      />
      <svg className="w-4 h-4 ml-2 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z" />
      </svg>
    </div>
  </div>

  {/* Right: Welcome, Upload, Profile, Logout */}
  <div className="flex items-center gap-4">
    {/* Welcome Text */}
    <p className="text-sm text-gray-300 hidden sm:block">
      Welcome, <span className="text-white font-semibold">{username}</span>
    </p>

    {/* Upload Button */}
    <button
      onClick={toggleUploadForm}
      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-sm font-medium shadow-md hover:shadow-blue-500/40 transition duration-300"
    >
      {openUploadForm ? "Close" : "Upload +"}
    </button>

    {/* Profile Icon */}
    <div className="relative group">
      <img
        src={`https://ui-avatars.com/api/?name=${username}&background=0D8ABC&color=fff&rounded=true&size=32`}
        alt="profile"
        className="w-9 h-9 rounded-full cursor-pointer border border-gray-600"
      />
      {/* Dropdown */}
      <div className="absolute right-0 mt-2 w-40 bg-[#1a1a1a] text-white rounded-xl shadow-lg hidden group-hover:block z-50">
        <ul className="py-2 text-sm">
          <li className="px-4 py-2 hover:bg-blue-600 cursor-pointer">My Profile</li>
          <li className="px-4 py-2 hover:bg-blue-600 cursor-pointer">Settings</li>
          <li className="px-4 py-2 hover:bg-red-600 cursor-pointer" onClick={() => {
            fetch("http://localhost:3000/logout", {
              method: "POST",
              credentials: "include",
            }).then(() => navigate("/"));
          }}>Logout</li>
        </ul>
      </div>
    </div>
  </div>
</nav>



      {/* Upload Form */}
      {openUploadForm && (
        <div className="flex justify-center items-start mt-10 px-4">
          <div className="w-full max-w-xl bg-[#111] p-8 rounded-2xl shadow-2xl border border-gray-700">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <label
                htmlFor="fileInput"
                className="border-2 border-dashed border-gray-600 rounded-xl p-10 flex flex-col items-center justify-center hover:border-blue-400 hover:bg-black/20 transition-all duration-300 cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-14 h-14 text-blue-400 mb-4 animate-pulse"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12V4m0 0L8 8m4-4l4 4"
                  />
                </svg>
                <p className="text-gray-400 text-sm">Click to select files or drag and drop</p>
                {files.length > 0 && (
                  <p className="mt-2 text-green-400 text-sm">{files.length} file(s) selected</p>
                )}
              </label>
              <input
                id="fileInput"
                type="file"
                multiple
                onChange={handleChange}
                className="hidden"
              />
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-green-500/40"
              >
                Upload Files
              </button>
            </form>
          </div>
        </div>
      )}

      {showToast && (
        <div
          className="fixed bottom-6 right-6 bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg z-50 transition-opacity"
          style={{
            animation: "fadeInOut 4s ease-in-out forwards",
          }}
        >
          ✅ {uploaded.length} file{uploaded.length > 1 ? "s" : ""} uploaded successfully!
        </div>
      )}







    <div className="mt-10 px-6">
  <h3 className="text-xl font-bold mb-4 text-white">📁 Your Uploaded Files</h3>

  {uploaded.length === 0 ? (
    <p className="text-gray-400">No files uploaded yet.</p>
  ) : (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {uploaded.map((file, idx) => (
        <li key={idx} className="bg-[#1a1a1a] p-4 rounded-xl border border-gray-700 shadow-lg">
          <h4 className="text-lg font-semibold text-blue-300 truncate">{file.filename}</h4>

          <p className="text-sm text-gray-400 mt-1">
            <span className="font-medium text-white">Uploaded:</span>{" "}
            {new Date(file.createdAt).toLocaleString()}
          </p>

          {file.size && (
            <p className="text-sm text-gray-400">
              <span className="font-medium text-white">Size:</span>{" "}
              {(file.size / (1024 * 1024)).toFixed(2)} MB
            </p>
          )}

          <div className="flex gap-2 mt-4 flex-wrap">
            <a
              href={file.path}
              target="_blank"
              rel="noreferrer"
              className="text-sm px-3 py-1 bg-blue-600 rounded hover:bg-blue-700 transition"
            >
              Open
            </a>
            <a
              href={file.path}
              download
              className="text-sm px-3 py-1 bg-green-600 rounded hover:bg-green-700 transition"
            >
              Download
            </a>
            <button
              onClick={() => {
                navigator.clipboard.writeText(file.path);
                alert("Copied file link to clipboard!");
              }}
              className="text-sm px-3 py-1 bg-yellow-600 rounded hover:bg-yellow-700 transition"
            >
              Copy Link
            </button>
            {/* Optional delete */}
            {/* <button
              onClick={() => handleDelete(file._id)}
              className="text-sm px-3 py-1 bg-red-600 rounded hover:bg-red-700 transition"
            >
              Delete
            </button> */}
          </div>
        </li>
      ))}
    </ul>
  )}
</div>



    </div>






    </>
  );
};

export default Home;
