import React from "react";
import { Menu, UploadCloud, UserCircle2 } from "lucide-react";

const Navbar = ({ username, setOpenUploadForm }) => {
  const handleUploadClick = () => {
    setOpenUploadForm(true);
  };

  return (
    <nav className="bg-[#111] text-white px-6 py-3 shadow-md flex justify-between items-center border-b border-gray-800">
      {/* Left: Logo + Nav Links */}
      <div className="flex items-center gap-6">
        <div className="text-xl font-bold text-blue-500 flex items-center gap-2">
          <Menu className="w-5 h-5" />
          DriveX
        </div>

        <ul className="hidden md:flex gap-5 text-sm font-medium text-gray-300">
          <li className="hover:text-white cursor-pointer transition">My Drive</li>
          <li className="hover:text-white cursor-pointer transition">Shared</li>
          <li className="hover:text-white cursor-pointer transition">Recent</li>
          <li className="hover:text-white cursor-pointer transition">Trash</li>
        </ul>
      </div>

      {/* Right: Upload + Username */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleUploadClick}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-all duration-300"
        >
          <UploadCloud className="w-4 h-4" />
          Upload +
        </button>

        <div className="flex items-center gap-2 bg-gray-800 px-3 py-1 rounded-full text-sm text-gray-300">
          <UserCircle2 className="w-5 h-5 text-blue-400" />
          {username}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
