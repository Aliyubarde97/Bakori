import  { useState } from 'react';
import logo from "../../assets/logo.jpeg"

const Navbar = () => {
  const [isNewsOpen, setIsNewsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-green-500 to-green-700 p-4 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <div className="">
          <img src={logo} alt="" className='w-[50px]' />

        </div>
      

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          <li>
            <a href="#" className="text-white hover:text-gray-200">Home</a>
          </li>
          <li className="relative">
            <button
              onClick={() => setIsNewsOpen(!isNewsOpen)}
              className="text-white hover:text-gray-200 focus:outline-none"
            >
              News
              <svg
                className={`ml-1 h-4 w-4 inline-block transform transition-transform duration-200 ${
                  isNewsOpen ? 'rotate-180' : ''
                }`}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            {isNewsOpen && (
              <ul className="absolute left-0 mt-2 w-40 bg-white shadow-lg rounded-md overflow-hidden z-50">
                <li>
                  <a href="#" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">Project</a>
                </li>
                <li>
                  <a href="#" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">Program</a>
                </li>
              </ul>
            )}
          </li>
          <li>
            <a href="#" className="text-white hover:text-gray-200">Leadership</a>
          </li>
          <li>
            <a href="#" className="text-white hover:text-gray-200">About</a>
          </li>
          <li>
            <a href="#" className="text-white hover:text-gray-200">Contact Us</a>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white focus:outline-none"
          >
            <svg
              className="h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-4">
          <ul className="flex flex-col space-y-2">
            <li>
              <a href="#" className="block text-white hover:text-gray-200 py-2">Home</a>
            </li>
            <li>
              <button
                onClick={() => setIsNewsOpen(!isNewsOpen)}
                className="block text-white hover:text-gray-200 py-2 focus:outline-none w-full text-left flex justify-between items-center"
              >
                News
                <svg
                  className={`ml-1 h-4 w-4 inline-block transform transition-transform duration-200 ${
                    isNewsOpen ? 'rotate-180' : ''
                  }`}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              {isNewsOpen && (
                <ul className="ml-4 mt-1 space-y-1">
                  <li>
                    <a href="#" className="block px-4 py-2 text-white hover:bg-green-600 rounded-md">Project</a>
                  </li>
                  <li>
                    <a href="#" className="block px-4 py-2 text-white hover:bg-green-600 rounded-md">Program</a>
                  </li>
                </ul>
              )}
            </li>
            <li>
              <a href="#" className="block text-white hover:text-gray-200 py-2">Leadership</a>
            </li>
            <li>
              <a href="#" className="block text-white hover:text-gray-200 py-2">About</a>
            </li>
            <li>
              <a href="#" className="block text-white hover:text-gray-200 py-2">Contact Us</a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;